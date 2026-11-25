import { useRouter } from "expo-router";
import { useEffect, useRef } from "react";
import {
  FlatList,
  Image,
  ImageSourcePropType,
  Pressable,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import { completeOnboarding } from "../../lib/onboarding";

type Slide = {
  id: string;
  title: string;
  body: string;
  image: ImageSourcePropType;
};

// Adjust the require() paths if your images live somewhere else
const slides: Slide[] = [
  {
    id: "1",
    title: "You ought to know where your money goes",
    body: "Get an overview of how you are performing and motivate yourself to achieve even more.",
    image: require("../../../assets/images/onboarding/onboarding-0.png"),
  },
  {
    id: "2",
    title: "Gain total control of your money",
    body: "Track your transaction easily, with categories and financial report",
    image: require("../../../assets/images/onboarding/onboarding-3.png"),
  },
  {
    id: "3",
    title: "Plan ahead and manage your money better",
    body: "Setup your budget for each category so you're in control. Track categories you spend the most money on",
    image: require("../../../assets/images/onboarding/onboarding-01.png"),
  },
];

// Illustration that gently floats up and down
function FloatingImage({ source }: { source: ImageSourcePropType }) {
  const y = useSharedValue(0);

  useEffect(() => {
    y.value = withRepeat(
      withSequence(
        withTiming(-10, { duration: 1800, easing: Easing.inOut(Easing.sin) }),
        withTiming(0, { duration: 1800, easing: Easing.inOut(Easing.sin) }),
      ),
      -1,
    );
  }, []);

  const style = useAnimatedStyle(() => ({
    transform: [{ translateY: y.value }],
  }));

  return (
    <Animated.View className="h-full w-full" style={style}>
      <Image source={source} className="h-full w-full" resizeMode="contain" />
    </Animated.View>
  );
}

// Active step is a tall pill, the others are small dots
function Indicator({ active }: { active: boolean }) {
  return (
    <View
      className={
        active
          ? "h-4 w-1.5 rounded-full bg-primary"
          : "h-1.5 w-1.5 rounded-full bg-gray-300"
      }
    />
  );
}

export default function Onboarding() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const listRef = useRef<FlatList<Slide>>(null);

  const finish = async () => {
    await completeOnboarding();
    router.replace("/(auth)/signin");
  };

  const goNext = (index: number) => {
    if (index === slides.length - 1) return finish();
    listRef.current?.scrollToIndex({ index: index + 1, animated: true });
  };

  return (
    <SafeAreaView className="flex-1 bg-onboard">
      {/* Skip pill */}
      <View className="items-end px-5 pt-2">
        <Pressable
          onPress={finish}
          hitSlop={10}
          className="rounded-full bg-white/20 px-4 py-2"
        >
          <Text className="text-sm font-medium text-white">Skip</Text>
        </Pressable>
      </View>

      <FlatList
        ref={listRef}
        data={slides}
        keyExtractor={(s) => s.id}
        horizontal
        pagingEnabled
        bounces={false}
        showsHorizontalScrollIndicator={false}
        getItemLayout={(_, i) => ({
          length: width,
          offset: width * i,
          index: i,
        })}
        renderItem={({ item, index }) => (
          // Each page is exactly one screen wide, so width has to stay dynamic
          <View className="flex-1" style={{ width }}>
            {/* Illustration */}
            <View className="flex-1 px-10 pb-6 pt-4">
              <FloatingImage source={item.image} />
            </View>

            {/* White card */}
            <View className="mx-5 mb-4 rounded-[40px] bg-white px-6 pb-8 pt-8 shadow-xl shadow-black/20">
              <Text className="text-center text-[26px] font-bold leading-8 text-ink">
                {item.title}
              </Text>
              <Text className="mt-4 text-center text-[15px] leading-6 text-muted">
                {item.body}
              </Text>

              <View className="my-6 flex-row items-center justify-center gap-1.5">
                {slides.map((s, i) => (
                  <Indicator key={s.id} active={i === index} />
                ))}
              </View>

              <Pressable
                onPress={() => goNext(index)}
                className="w-3/5 items-center self-center rounded-full bg-primary py-4"
              >
                <Text className="text-base font-semibold text-white">
                  {index === slides.length - 1 ? "Get Started" : "Next"}
                </Text>
              </Pressable>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

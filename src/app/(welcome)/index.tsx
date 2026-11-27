import { useUser } from "@clerk/expo";
import { router } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../../constants/theme";

export default function WelcomeScreen() {
  const { user } = useUser();
  const firstName = user?.firstName || "John";

  return (
    <SafeAreaView
      className="flex-1 px-6 pb-8"
      style={{ backgroundColor: colors.screen }}
    >
      {/* Centered Glossy Checkmark & Greeting */}
      <View className="flex-1 items-center justify-center">
        <Image
          source={require("../../../assets/images/onboarding/glossy.png")}
          className="mb-8 h-32 w-32"
          resizeMode="contain"
        />

        <Text
          className="text-center text-2xl leading-9"
          style={{ color: colors.ink }}
        >
          Hi! <Text className="font-bold">{firstName}</Text>
          {"\n"}
          Welcome to Brees
        </Text>
      </View>

      {/* Bottom Pill CTA */}
      <TouchableOpacity
        onPress={() => router.push("/(welcome)/get-started")}
        activeOpacity={0.85}
        className="items-center rounded-full py-4"
        style={{ backgroundColor: colors.background }}
      >
        <Text
          className="text-base font-semibold"
          style={{ color: colors.white }}
        >
          Let's get started
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

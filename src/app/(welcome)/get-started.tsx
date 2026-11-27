import { useUser } from "@clerk/expo";
import { router } from "expo-router";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../../constants/theme";

const ONBOARDING_STEPS = [
  {
    id: "verify-email",
    title: "Verify your email address",
    description:
      "This is the bank account we would track and manage your spendings",
    route: "/(welcome)/verify-status",
    image: require("../../../assets/images/onboarding/get-started-1.png"),
  },
  {
    id: "connect-bank",
    title: "Connect your bank account",
    description:
      "This is the bank account we would track and manage your spendings",
    route: "/(welcome)/connect-bank",
    image: require("../../../assets/images/onboarding/get-started-2.png"),
  },
  {
    id: "security-pin",
    title: "Setup a security pin",
    description:
      "This is the bank account we would track and manage your spendings",
    route: "/(welcome)/security-pin",
    image: require("../../../assets/images/onboarding/get-started-3.png"),
  },
  {
    id: "about-you",
    title: "Tell us more about you",
    description:
      "This is the bank account we would track and manage your spendings",
    route: "/(welcome)/about-you",
    image: require("../../../assets/images/onboarding/get-started-4.png"),
  },
];

export default function GetStarted() {
  const { user } = useUser();

  const handleCompleteOnboarding = async () => {
    try {
      await user?.update({
        unsafeMetadata: {
          ...user.unsafeMetadata,
          onboardingComplete: true,
        },
      });
    } finally {
      router.replace("/");
    }
  };

  return (
    <SafeAreaView
      className="flex-1"
      style={{ backgroundColor: colors.background }}
    >
      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Right Skip Button */}
        <View className="mt-2 items-end">
          <TouchableOpacity
            onPress={handleCompleteOnboarding}
            className="rounded-full px-4 py-1.5"
            style={{ backgroundColor: colors.glow }}
          >
            <Text
              className="text-xs font-medium"
              style={{ color: colors.white }}
            >
              Skip
            </Text>
          </TouchableOpacity>
        </View>

        {/* Header */}
        <View className="mb-7 mt-3">
          <Text
            className="mb-1.5 text-2xl font-bold"
            style={{ color: colors.white }}
          >
            Get started
          </Text>
          <Text className="text-sm text-white/80">
            Get most out of your Brees account
          </Text>
        </View>

        {/* Action Cards */}
        <View className="gap-4">
          {ONBOARDING_STEPS.map((step) => (
            <TouchableOpacity
              key={step.id}
              onPress={() => router.push(step.route as any)}
              activeOpacity={0.85}
              className="relative flex-row items-center justify-between overflow-hidden rounded-2xl p-5"
              style={{ backgroundColor: "rgba(255, 255, 255, 0.12)" }}
            >
              <View className="flex-1 pr-24">
                <Text
                  className="mb-1.5 text-base font-bold"
                  style={{ color: colors.white }}
                >
                  {step.title}
                </Text>
                <Text className="text-xs leading-4 text-white/75">
                  {step.description}
                </Text>
              </View>

              <Image
                source={step.image}
                resizeMode="contain"
                className="absolute -bottom-1 -right-1 h-24 w-24"
              />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

import { useRouter } from "expo-router";
import { useCallback } from "react";
import AnimatedSplash from "../components/splash/AnimatedSplash";
import { hasOnboarded, resetOnboarding } from "../lib/onboarding";

export default function Index() {
  const router = useRouter();

  // Runs when the splash animation finishes (about 3 seconds in)
  const handleFinish = useCallback(async () => {
    await resetOnboarding(); // TEMPORARY: remove after testing
    const done = await hasOnboarded();
    router.replace(done ? "/(auth)/signin" : "/(onboarding)");
  }, [router]);

  return <AnimatedSplash onFinish={handleFinish} />;
}

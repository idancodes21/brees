import { useSignUp as useClerkSignUp } from "@clerk/expo";
import { Href, router } from "expo-router";
import { useState } from "react";
import { Alert } from "react-native";

const CODE_LENGTH = 6;
const AFTER_SIGNUP_ROUTE = "/(welcome)";

export function useVerifyEmail() {
  const { signUp } = useClerkSignUp();
  const [verifying, setVerifying] = useState(false);
  const [resending, setResending] = useState(false);

  const verifyCode = async (code: string): Promise<boolean> => {
    if (verifying || code.length !== CODE_LENGTH) return false;

    try {
      setVerifying(true);

      const { error } = await signUp.verifications.verifyEmailCode({ code });

      if (error) {
        Alert.alert("Verification failed", error.longMessage ?? error.message);
        return false;
      }

      if (signUp.status !== "complete") {
        Alert.alert(
          "Almost there",
          `Your account still needs: ${signUp.missingFields.join(", ")}`,
        );
        return false;
      }

      const { error: finalizeError } = await signUp.finalize({
        navigate: ({ session, decorateUrl }) => {
          if (session.currentTask) {
            console.warn("Pending Clerk session task:", session.currentTask);
            return;
          }

          router.replace(decorateUrl(AFTER_SIGNUP_ROUTE) as Href);
        },
      });

      if (finalizeError) {
        Alert.alert(
          "Couldn't finish sign up",
          finalizeError.longMessage ?? finalizeError.message,
        );
        return false;
      }

      return true;
    } catch {
      Alert.alert(
        "Verification failed",
        "Something went wrong. Please try again.",
      );
      return false;
    } finally {
      setVerifying(false);
    }
  };

  const resendCode = async (): Promise<boolean> => {
    if (resending) return false;

    try {
      setResending(true);

      const { error } = await signUp.verifications.sendEmailCode();

      if (error) {
        Alert.alert(
          "Couldn't resend the code",
          error.longMessage ?? error.message,
        );
        return false;
      }

      return true;
    } catch {
      Alert.alert(
        "Couldn't resend the code",
        "Something went wrong. Please try again.",
      );
      return false;
    } finally {
      setResending(false);
    }
  };

  return {
    verifying,
    resending,
    verifyCode,
    resendCode,
  };
}

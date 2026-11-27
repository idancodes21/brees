import { useSignIn as useClerkSignIn } from "@clerk/expo";
import { useState } from "react";
import { Alert } from "react-native";

type SignInResult = "complete" | "code" | "error";

export function useSignInForm() {
  const { signIn } = useClerkSignIn();
  const [loading, setLoading] = useState(false);

  const handleSignin = async (
    email: string,
    password: string,
  ): Promise<SignInResult> => {
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail || !password) {
      Alert.alert("Missing fields", "Please enter your email and password.");
      return "error";
    }

    try {
      setLoading(true);

      const { error } = await signIn.password({
        emailAddress: cleanEmail,
        password,
      });

      if (error) {
        Alert.alert("Login failed", error.longMessage ?? error.message);
        return "error";
      }

      if (signIn.status === "complete") {
        return "complete";
      }

      if (
        signIn.status === "needs_client_trust" ||
        signIn.status === "needs_second_factor"
      ) {
        const canUseEmailCode = signIn.supportedSecondFactors?.some(
          (factor) => factor.strategy === "email_code",
        );

        if (!canUseEmailCode) {
          Alert.alert(
            "Extra verification needed",
            "This account uses a verification method the app doesn't support yet.",
          );
          return "error";
        }

        const { error: sendError } = await signIn.mfa.sendEmailCode();

        if (sendError) {
          Alert.alert(
            "Couldn't send the code",
            sendError.longMessage ?? sendError.message,
          );
          return "error";
        }

        return "code";
      }

      Alert.alert(
        "Couldn't finish signing in",
        "Something unexpected happened. Please try again.",
      );

      console.warn("Unhandled sign-in status:", signIn.status);
      return "error";
    } catch {
      Alert.alert("Login failed", "Something went wrong. Please try again.");
      return "error";
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyCode = async (value: string): Promise<boolean> => {
    if (value.length !== 6) return false;

    try {
      setLoading(true);

      const { error } = await signIn.mfa.verifyEmailCode({ code: value });

      if (error) {
        Alert.alert("Verification failed", error.longMessage ?? error.message);
        return false;
      }

      if (signIn.status === "complete") {
        return true;
      }

      Alert.alert(
        "Couldn't finish signing in",
        "Something unexpected happened. Please try again.",
      );

      console.warn("Unhandled sign-in status:", signIn.status);
      return false;
    } catch {
      Alert.alert(
        "Verification failed",
        "Something went wrong. Please try again.",
      );
      return false;
    } finally {
      setLoading(false);
    }
  };

  const resendCode = async () => {
    try {
      setLoading(true);

      const { error } = await signIn.mfa.sendEmailCode();

      if (error) {
        Alert.alert(
          "Couldn't resend the code",
          error.longMessage ?? error.message,
        );
        return;
      }

      Alert.alert("Code sent", "We sent a new code to your email.");
    } catch {
      Alert.alert(
        "Couldn't resend the code",
        "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const resetSignIn = async () => {
    await signIn.reset();
  };

  const finalizeSignIn = async (onSuccess: () => void) => {
    const { error } = await signIn.finalize({
      navigate: ({ session }) => {
        if (session.currentTask) {
          console.warn("Pending Clerk session task:", session.currentTask);
          return;
        }

        onSuccess();
      },
    });

    if (error) {
      Alert.alert("Couldn't sign you in", error.longMessage ?? error.message);
    }
  };

  return {
    loading,
    handleSignin,
    handleVerifyCode,
    resendCode,
    resetSignIn,
    finalizeSignIn,
  };
}

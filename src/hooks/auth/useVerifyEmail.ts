import { useSignUp as useClerkSignUp } from "@clerk/expo";
import { Href, router } from "expo-router";
import { useState } from "react";
import { toast } from "sonner-native";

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
        toast.error("Verification failed", {
          description: error.longMessage ?? error.message,
        });
        return false;
      }

      if (signUp.status !== "complete") {
        toast.warning("Almost there", {
          description: `Your account still needs: ${signUp.missingFields.join(", ")}`,
        });
        return false;
      }

      const { error: finalizeError } = await signUp.finalize({
        navigate: ({ session, decorateUrl }) => {
          if (session.currentTask) {
            console.warn("Pending Clerk session task:", session.currentTask);

            toast.warning("Additional action required", {
              description: "Please complete the remaining account setup.",
            });
            return;
          }

          router.replace(decorateUrl(AFTER_SIGNUP_ROUTE) as Href);
        },
      });

      if (finalizeError) {
        toast.error("Couldn't finish sign up", {
          description: finalizeError.longMessage ?? finalizeError.message,
        });
        return false;
      }

      return true;
    } catch (error) {
      console.error("Email verification error:", error);

      toast.error("Verification failed", {
        description: "Something went wrong. Please try again.",
      });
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
        toast.error("Couldn't resend the code", {
          description: error.longMessage ?? error.message,
        });
        return false;
      }

      toast.success("Code sent", {
        description: "We've sent a new verification code to your email.",
      });

      return true;
    } catch (error) {
      console.error("Resend verification code error:", error);

      toast.error("Couldn't resend the code", {
        description: "Something went wrong. Please try again.",
      });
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

import { useSignIn as useClerkSignIn } from "@clerk/expo";
import { useState } from "react";
import { toast } from "sonner-native";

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
      toast.info("Missing fields", {
        description: "Please enter your email and password.",
      });
      return "error";
    }

    try {
      setLoading(true);

      const { error } = await signIn.password({
        emailAddress: cleanEmail,
        password,
      });

      if (error) {
        toast.error("Login failed", {
          description: error.longMessage ?? error.message,
        });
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
          toast.error("Extra verification needed", {
            description:
              "This account uses a verification method the app doesn't support yet.",
          });
          return "error";
        }

        const { error: sendError } = await signIn.mfa.sendEmailCode();

        if (sendError) {
          toast.error("Couldn't send the code", {
            description: sendError.longMessage ?? sendError.message,
          });
          return "error";
        }

        return "code";
      }

      toast.error("Couldn't finish signing in", {
        description: "Something unexpected happened. Please try again.",
      });

      console.warn("Unhandled sign-in status:", signIn.status);
      return "error";
    } catch (error) {
      console.error("Sign-in error:", error);

      toast.error("Login failed", {
        description: "Something went wrong. Please try again.",
      });
      return "error";
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyCode = async (value: string): Promise<boolean> => {
    if (value.length !== 6) {
      toast.info("Invalid code", {
        description: "Please enter the complete 6-digit verification code.",
      });
      return false;
    }

    try {
      setLoading(true);

      const { error } = await signIn.mfa.verifyEmailCode({ code: value });

      if (error) {
        toast.error("Verification failed", {
          description: error.longMessage ?? error.message,
        });
        return false;
      }

      if (signIn.status === "complete") {
        return true;
      }

      toast.error("Couldn't finish signing in", {
        description: "Something unexpected happened. Please try again.",
      });

      console.warn("Unhandled sign-in status:", signIn.status);
      return false;
    } catch (error) {
      console.error("Verification error:", error);

      toast.error("Verification failed", {
        description: "Something went wrong. Please try again.",
      });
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
        toast.error("Couldn't resend the code", {
          description: error.longMessage ?? error.message,
        });
        return;
      }

      toast.success("Code sent", {
        description: "We sent a new code to your email.",
      });
    } catch (error) {
      console.error("Resend code error:", error);

      toast.error("Couldn't resend the code", {
        description: "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const resetSignIn = async () => {
    await signIn.reset();
  };

  const finalizeSignIn = async (onSuccess: () => void) => {
    try {
      const { error } = await signIn.finalize({
        navigate: ({ session }) => {
          if (session.currentTask) {
            console.warn("Pending Clerk session task:", session.currentTask);
            toast.warning("Additional action required", {
              description: "Please complete the remaining sign-in steps.",
            });
            return;
          }

          onSuccess();
        },
      });

      if (error) {
        toast.error("Couldn't sign you in", {
          description: error.longMessage ?? error.message,
        });
      }
    } catch (error) {
      console.error("Finalize sign-in error:", error);

      toast.error("Couldn't sign you in", {
        description: "Something went wrong. Please try again.",
      });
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

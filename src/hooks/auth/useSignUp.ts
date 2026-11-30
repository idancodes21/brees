import { useSignUp as useClerkSignUp } from "@clerk/expo";
import { useState } from "react";
import { toast } from "sonner-native";

const EMAIL_REGEX = /^\S+@\S+\.\S+$/;

type SignUpFormData = {
  name: string;
  email: string;
  password: string;
  agreed: boolean;
};

export function useSignUpForm() {
  const { signUp } = useClerkSignUp();
  const [loading, setLoading] = useState(false);

  const handleSignup = async ({
    name,
    email,
    password,
    agreed,
  }: SignUpFormData) => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanName = name.trim().replace(/\s+/g, " ");

    // Validate fields
    if (!cleanName || !cleanEmail || !password) {
      toast.info("Missing fields", {
        description: "Please complete all fields.",
      });
      return;
    }

    if (!EMAIL_REGEX.test(cleanEmail)) {
      toast.error("Invalid email", {
        description: "Please enter a valid email address.",
      });
      return;
    }

    if (password.length < 8) {
      toast.error("Weak password", {
        description: "Your password must be at least 8 characters.",
      });
      return;
    }

    if (!agreed) {
      toast.info("Terms required", {
        description: "Please agree to the Terms of Service and Privacy Policy.",
      });
      return;
    }

    if (!signUp) {
      toast.error("Signup unavailable", {
        description: "Please try again in a moment.",
      });
      return;
    }

    // Split the full name into first and last name
    const [firstName, ...rest] = cleanName.split(" ");
    const lastName = rest.join(" ");

    try {
      setLoading(true);

      const { error } = await signUp.password({
        emailAddress: cleanEmail,
        password,
        firstName,
        lastName: lastName || undefined,
      });

      if (error) {
        toast.error("Sign up failed", {
          description: error.longMessage ?? error.message,
        });
        return;
      }

      // Send email verification code
      const { error: sendError } = await signUp.verifications.sendEmailCode();

      if (sendError) {
        toast.error("Couldn't send the code", {
          description: sendError.longMessage ?? sendError.message,
        });
        return;
      }

      toast.success("Verification code sent", {
        description: "Check your email for your 6-digit verification code.",
      });

      // Return the normalized email to the screen
      return cleanEmail;
    } catch (error) {
      console.error("Signup error:", error);

      toast.error("Sign up failed", {
        description: "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return {
    handleSignup,
    loading,
  };
}

import { useSignUp as useClerkSignUp } from "@clerk/expo";
import { useState } from "react";
import { Alert } from "react-native";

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
      Alert.alert("Missing fields", "Please complete all fields.");
      return;
    }

    if (!EMAIL_REGEX.test(cleanEmail)) {
      Alert.alert("Invalid email", "Please enter a valid email address.");
      return;
    }

    if (password.length < 8) {
      Alert.alert(
        "Weak password",
        "Your password must be at least 8 characters.",
      );
      return;
    }

    if (!agreed) {
      Alert.alert(
        "Terms required",
        "Please agree to the Terms of Service and Privacy Policy.",
      );
      return;
    }

    if (!signUp) return;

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
        Alert.alert("Sign up failed", error.longMessage ?? error.message);
        return;
      }

      // Send email verification code
      const { error: sendError } = await signUp.verifications.sendEmailCode();

      if (sendError) {
        Alert.alert(
          "Couldn't send the code",
          sendError.longMessage ?? sendError.message,
        );
        return;
      }

      // Return the normalized email to the screen
      return cleanEmail;
    } catch {
      Alert.alert("Sign up failed", "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return {
    handleSignup,
    loading,
  };
}

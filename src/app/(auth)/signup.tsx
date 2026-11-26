import { useSignUp } from "@clerk/expo";
import { Link, router } from "expo-router";
import { useState } from "react";
import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { colors } from "../../constants/theme";

export default function Signup() {
  const { signUp } = useSignUp();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (!firstName || !lastName || !email || !password || !confirmPassword) {
      Alert.alert("Missing fields", "Please complete all fields.");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Password mismatch", "Your passwords do not match.");
      return;
    }

    if (password.length < 8) {
      Alert.alert(
        "Weak password",
        "Your password must be at least 8 characters.",
      );
      return;
    }

    if (!signUp) return;

    try {
      setLoading(true);

      await signUp.password({
        emailAddress: email.trim(),
        password,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
      });

      await signUp.verifications.sendEmailCode();

      router.push({
        pathname: "/(auth)/verifyemail",
        params: { email: email.trim() },
      });
    } catch (error: any) {
      const message =
        error.errors?.[0]?.longMessage ||
        error.errors?.[0]?.message ||
        "Something went wrong. Please try again.";

      Alert.alert("Sign up failed", message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      className="flex-1"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        className="flex-1"
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "center",
          paddingHorizontal: 24,
          paddingVertical: 40,
        }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="mb-10">
          <Text
            className="mb-3 text-4xl font-extrabold"
            style={{ color: colors.white }}
          >
            Create account
          </Text>

          <Text className="text-base leading-6" style={{ color: "#E5D9FF" }}>
            Join Bress and get started on your journey.
          </Text>
        </View>

        <View className="gap-5">
          <View className="flex-row gap-3">
            <View className="flex-1">
              <Text className="mb-2 font-medium text-white">First name</Text>
              <TextInput
                value={firstName}
                onChangeText={setFirstName}
                placeholder="First name"
                placeholderTextColor="#BDA8E8"
                autoCapitalize="words"
                className="rounded-2xl border border-white/20 bg-white/10 px-4 py-4 text-white"
              />
            </View>

            <View className="flex-1">
              <Text className="mb-2 font-medium text-white">Last name</Text>
              <TextInput
                value={lastName}
                onChangeText={setLastName}
                placeholder="Last name"
                placeholderTextColor="#BDA8E8"
                autoCapitalize="words"
                className="rounded-2xl border border-white/20 bg-white/10 px-4 py-4 text-white"
              />
            </View>
          </View>

          <View>
            <Text className="mb-2 font-medium text-white">Email address</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="you@example.com"
              placeholderTextColor="#BDA8E8"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              className="rounded-2xl border border-white/20 bg-white/10 px-4 py-4 text-white"
            />
          </View>

          <View>
            <Text className="mb-2 font-medium text-white">Password</Text>
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="At least 8 characters"
              placeholderTextColor="#BDA8E8"
              secureTextEntry
              autoComplete="new-password"
              className="rounded-2xl border border-white/20 bg-white/10 px-4 py-4 text-white"
            />
          </View>

          <View>
            <Text className="mb-2 font-medium text-white">
              Confirm password
            </Text>
            <TextInput
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              placeholder="Enter password again"
              placeholderTextColor="#BDA8E8"
              secureTextEntry
              autoComplete="new-password"
              className="rounded-2xl border border-white/20 bg-white/10 px-4 py-4 text-white"
            />
          </View>

          <TouchableOpacity
            onPress={handleSignup}
            disabled={loading}
            className="mt-3 items-center rounded-2xl py-4"
            style={{ backgroundColor: colors.wordmark }}
          >
            {loading ? (
              <ActivityIndicator color={colors.background} />
            ) : (
              <Text
                className="text-base font-bold"
                style={{ color: colors.background }}
              >
                Create account
              </Text>
            )}
          </TouchableOpacity>
        </View>

        <View className="mt-8 flex-row justify-center">
          <Text style={{ color: "#E5D9FF" }}>Already have an account? </Text>

          <Link href="/(auth)/signin" asChild>
            <Text className="font-bold" style={{ color: colors.wordmark }}>
              Sign in
            </Text>
          </Link>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

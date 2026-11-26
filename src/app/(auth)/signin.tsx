import { useSignUp } from "@clerk/expo";
import { Ionicons } from "@expo/vector-icons";
import { Link, router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../../constants/theme";

type FieldProps = TextInputProps & {
  label: string;
  right?: React.ReactNode;
};

function Field({ label, right, ...inputProps }: FieldProps) {
  return (
    <View
      className="flex-row items-center rounded-3xl px-5 py-2.5"
      style={{ backgroundColor: colors.white }}
    >
      <View className="flex-1">
        <Text className="text-[10px]" style={{ color: colors.label }}>
          {label}
        </Text>
        <TextInput
          placeholderTextColor={colors.label}
          className="py-1 text-sm"
          style={{ color: colors.ink }}
          {...inputProps}
        />
      </View>
      {right}
    </View>
  );
}

export default function Signin() {
  const { signUp } = useSignUp();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (!name.trim() || !email.trim() || !password) {
      Alert.alert("Missing fields", "Please complete all fields.");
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

    // The design has a single "Name" field, so split it for Clerk
    const [firstName, ...rest] = name.trim().split(/\s+/);
    const lastName = rest.join(" ");

    try {
      setLoading(true);

      await signUp.password({
        emailAddress: email.trim(),
        password,
        firstName,
        lastName: lastName || undefined,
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
    <SafeAreaView className="flex-1" style={{ backgroundColor: colors.screen }}>
      <StatusBar style="dark" />

      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        {/* Header */}
        <View className="h-12 items-center justify-center px-4 mt-6">
          <TouchableOpacity
            onPress={() => router.back()}
            className="absolute left-4 h-9 w-9 items-center justify-center rounded-full"
            style={{ backgroundColor: colors.white }}
          >
            <Ionicons name="chevron-back" size={20} color={colors.ink} />
          </TouchableOpacity>

          <Text className="text-base font-bold text-['131313']">Sign In</Text>
        </View>

        <ScrollView
          className="flex-1"
          contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 28 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Text
            className="mb-2 text-2xl font-extrabold"
            style={{ color: colors.ink }}
          >
            Welcome to Back
          </Text>
          <Text className="mb-8 text-sm" style={{ color: colors.ink }}>
            Hey you’re back, fill in your details to get back in
          </Text>

          <View className="gap-3">
            <Field
              label="Email"
              value={email}
              onChangeText={setEmail}
              placeholder="you@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
            />

            <Field
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="Enter password"
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              autoComplete="new-password"
              right={
                <Pressable
                  onPress={() => setShowPassword((v) => !v)}
                  hitSlop={10}
                >
                  <Ionicons
                    name={showPassword ? "eye-off" : "eye"}
                    size={20}
                    color={colors.background}
                  />
                </Pressable>
              }
            />
          </View>

          {/* Forgot password */}
          <View className="flex items-end mt-5">
            <Link href="/">
              <Text className="text-['#2C14DD'] font-bold">
                Forgot password?
              </Text>
            </Link>
          </View>
        </ScrollView>

        {/* Bottom actions */}
        <View className="flex-row items-center justify-between px-5 pb-4 pt-2">
          <Link href="/(auth)/signup" asChild>
            <TouchableOpacity
              className="rounded-full px-5 py-3"
              style={{ backgroundColor: colors.pill }}
            >
              <Text
                className="text-xs font-medium"
                style={{ color: colors.background }}
              >
                Register
              </Text>
            </TouchableOpacity>
          </Link>

          <TouchableOpacity
            onPress={handleSignup}
            disabled={loading}
            className="ml-6 h-14 flex-1 items-center justify-center rounded-full"
            style={{ backgroundColor: colors.background }}
          >
            {loading ? (
              <ActivityIndicator color={colors.white} />
            ) : (
              <Text
                className="text-sm font-bold"
                style={{ color: colors.white }}
              >
                Login
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

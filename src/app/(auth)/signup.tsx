import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AuthButton from "../../components/auth/AuthButton";
import AuthField from "../../components/auth/AuthField";
import AuthFooter from "../../components/auth/AuthFooter";
import AuthHeader from "../../components/auth/AuthHeader";
import PasswordField from "../../components/auth/PasswordField";
import { colors } from "../../constants/theme";
import { useSignUpForm } from "../../hooks/auth/useSignUp";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agreed, setAgreed] = useState(false);

  const { handleSignup, loading } = useSignUpForm();

  const onSignup = async () => {
    const cleanEmail = await handleSignup({
      name,
      email,
      password,
      agreed,
    });

    if (!cleanEmail) return;

    router.push({
      pathname: "/(auth)/verifyemail",
      params: { email: cleanEmail },
    });
  };

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: colors.screen }}>
      <StatusBar style="dark" />

      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <AuthHeader title="Sign Up" onBack={() => router.back()} />

        <ScrollView
          className="flex-1"
          contentContainerStyle={{
            paddingHorizontal: 20,
            paddingTop: 28,
          }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Text
            className="mb-2 text-2xl font-extrabold"
            style={{ color: colors.ink }}
          >
            Welcome to Brees
          </Text>

          <Text className="mb-8 text-sm" style={{ color: colors.ink }}>
            Complete the sign up to get started
          </Text>

          <View className="gap-3">
            <AuthField
              label="Name"
              value={name}
              onChangeText={setName}
              placeholder="Your full name"
              autoCapitalize="words"
              autoComplete="name"
            />

            <AuthField
              label="Email"
              value={email}
              onChangeText={setEmail}
              placeholder="you@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="email"
            />

            <PasswordField
              value={password}
              onChangeText={setPassword}
              placeholder="At least 8 characters"
            />
          </View>

          {/* Terms */}
          <Pressable
            onPress={() => setAgreed((value) => !value)}
            className="mt-6 flex-row items-start gap-3"
          >
            <View
              className="mt-0.5 h-5 w-5 items-center justify-center rounded-md border-2"
              style={{
                borderColor: colors.background,
                backgroundColor: agreed ? colors.background : "transparent",
              }}
            >
              {agreed && (
                <Ionicons name="checkmark" size={14} color={colors.white} />
              )}
            </View>

            <Text
              className="flex-1 text-sm leading-5"
              style={{ color: colors.ink }}
            >
              By signing up, you agree to the{" "}
              <Text style={{ color: colors.background }}>
                Terms of Service and Privacy Policy
              </Text>
            </Text>
          </Pressable>
        </ScrollView>

        {/* Bottom actions */}
        <View className="flex-row items-center justify-between px-5 pb-4 pt-2">
          <AuthFooter title="Login" href="/(auth)/signin" />

          <AuthButton title="Register" loading={loading} onPress={onSignup} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

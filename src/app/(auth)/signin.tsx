import { useAuth } from "@clerk/expo";
import { Link, Redirect, router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AuthButton from "../../components/auth/AuthButton";
import AuthField from "../../components/auth/AuthField";
import AuthFooter from "../../components/auth/AuthFooter";
import AuthHeader from "../../components/auth/AuthHeader";
import PasswordField from "../../components/auth/PasswordField";
import VerificationCodeInput from "../../components/auth/VerificationCodeInput";
import { colors } from "../../constants/theme";
import { useSignInForm } from "../../hooks/auth/useSignIn";

type Step = "credentials" | "code";

const CODE_LENGTH = 6;

export default function Signin() {
  const { isSignedIn, isLoaded } = useAuth();

  const {
    loading,
    handleSignin,
    handleVerifyCode,
    resendCode,
    resetSignIn,
    finalizeSignIn,
  } = useSignInForm();

  const [step, setStep] = useState<Step>("credentials");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");

  if (!isLoaded) {
    return null;
  }

  if (isSignedIn) {
    return <Redirect href="/(tabs)" />;
  }

  const finishSignIn = async () => {
    await finalizeSignIn(() => {
      router.replace("/(tabs)");
    });
  };

  const onSignin = async () => {
    const result = await handleSignin(email, password);

    if (result === "complete") {
      await finishSignIn();
      return;
    }

    if (result === "code") {
      setStep("code");
    }
  };

  const onVerifyCode = async (value: string) => {
    if (loading || value.length !== CODE_LENGTH) return;

    const success = await handleVerifyCode(value);

    if (success) {
      await finishSignIn();
    } else {
      setCode("");
    }
  };

  const handleCodeChange = (text: string) => {
    const digits = text.replace(/\D/g, "").slice(0, CODE_LENGTH);

    setCode(digits);

    if (digits.length === CODE_LENGTH) {
      onVerifyCode(digits);
    }
  };

  const handleBack = async () => {
    if (step === "code") {
      await resetSignIn();
      setCode("");
      setStep("credentials");
      return;
    }

    if (router.canGoBack()) {
      router.back();
    }
  };

  const isCodeStep = step === "code";

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: colors.screen }}>
      <StatusBar style="dark" />

      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <AuthHeader
          title={isCodeStep ? "Verify it's you" : "Sign In"}
          onBack={handleBack}
        />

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
            {isCodeStep ? "Check your email" : "Welcome Back"}
          </Text>

          <Text className="mb-8 text-sm" style={{ color: colors.ink }}>
            {isCodeStep
              ? `We sent a ${CODE_LENGTH}-digit code to ${email.trim().toLowerCase()}`
              : "Hey you’re back, fill in your details to get back in"}
          </Text>

          {isCodeStep ? (
            <VerificationCodeInput
              value={code}
              onChangeText={handleCodeChange}
              editable={!loading}
            />
          ) : (
            <View className="gap-3">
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
                placeholder="Enter password"
                autoComplete="current-password"
              />

              <View className="mt-2 flex items-end">
                <Link href="/">
                  <Text className="font-bold text-[#2C14DD]">
                    Forgot password?
                  </Text>
                </Link>
              </View>
            </View>
          )}
        </ScrollView>

        {/* Bottom actions */}
        <View className="flex-row items-center justify-between px-5 pb-4 pt-2">
          {isCodeStep ? (
            <TouchableOpacity
              onPress={resendCode}
              disabled={loading}
              className="rounded-full px-5 py-3"
              style={{ backgroundColor: colors.pill }}
            >
              <Text
                className="text-xs font-medium"
                style={{ color: colors.background }}
              >
                Resend code
              </Text>
            </TouchableOpacity>
          ) : (
            <AuthFooter title="Register" href="/(auth)/signup" />
          )}

          <AuthButton
            title={isCodeStep ? "Verify" : "Login"}
            loading={loading}
            onPress={() => (isCodeStep ? onVerifyCode(code) : onSignin())}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

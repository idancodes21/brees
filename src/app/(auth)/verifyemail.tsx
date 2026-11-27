import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AuthButton from "../../components/auth/AuthButton";
import AuthHeader from "../../components/auth/AuthHeader";
import VerificationCodeInput from "../../components/auth/VerificationCodeInput";
import { colors } from "../../constants/theme";
import { useVerifyEmail } from "../../hooks/auth/useVerifyEmail";

const CODE_LENGTH = 6;
const RESEND_SECONDS = 30;

export default function VerifyEmail() {
  const { email } = useLocalSearchParams<{ email?: string }>();

  const [code, setCode] = useState("");
  const [cooldown, setCooldown] = useState(RESEND_SECONDS);

  const { verifying, resending, verifyCode, resendCode } = useVerifyEmail();

  // Countdown for the resend button
  useEffect(() => {
    if (cooldown <= 0) return;

    const timer = setTimeout(() => {
      setCooldown((current) => current - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [cooldown]);

  const handleVerify = async () => {
    if (code.length !== CODE_LENGTH || verifying) return;

    await verifyCode(code);
  };

  const handleChange = (text: string) => {
    const digits = text.replace(/\D/g, "").slice(0, CODE_LENGTH);

    setCode(digits);

    // Automatically verify after the sixth digit
    if (digits.length === CODE_LENGTH) {
      verifyCode(digits);
    }
  };

  const handleResend = async () => {
    if (cooldown > 0 || resending) return;

    const success = await resendCode();

    if (success) {
      setCooldown(RESEND_SECONDS);
      setCode("");
    }
  };

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: colors.screen }}>
      <StatusBar style="dark" />

      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <AuthHeader title="" onBack={() => router.back()} />

        <View className="flex-1 items-center px-5 pt-10">
          {/* Email icon */}
          <View
            className="h-24 w-24 items-center justify-center rounded-full"
            style={{ backgroundColor: colors.pill }}
          >
            <Ionicons name="mail" size={44} color={colors.background} />
          </View>

          <Text
            className="mt-8 text-center text-xl font-extrabold"
            style={{ color: colors.ink }}
          >
            Check your email
          </Text>

          <Text
            className="mt-2 text-center text-sm leading-5"
            style={{ color: colors.ink }}
          >
            We sent a {CODE_LENGTH}-digit code to{"\n"}
            <Text className="font-bold">{email ?? "your email"}</Text>
          </Text>

          <View className="mt-8 w-full">
            <VerificationCodeInput
              value={code}
              onChangeText={handleChange}
              editable={!verifying}
              centered
            />
          </View>

          {/* Resend code */}
          <TouchableOpacity
            onPress={handleResend}
            disabled={cooldown > 0 || resending || verifying}
            className="mt-6"
          >
            <Text
              className="text-sm font-medium"
              style={{
                color:
                  cooldown > 0 || resending ? colors.label : colors.background,
              }}
            >
              {resending
                ? "Sending code..."
                : cooldown > 0
                  ? `Resend code in ${cooldown}s`
                  : "Resend code"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Bottom action */}
        <View className="px-5 pb-4 pt-2">
          <AuthButton
            title="Verify"
            loading={verifying}
            onPress={handleVerify}
            fullWidth
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

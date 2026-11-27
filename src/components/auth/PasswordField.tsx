import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable } from "react-native";
import { colors } from "../../constants/theme";
import AuthField from "./AuthField";

type PasswordFieldProps = {
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
  autoComplete?: "new-password" | "current-password";
};

export default function PasswordField({
  value,
  onChangeText,
  placeholder = "Enter password",
  autoComplete = "new-password",
}: PasswordFieldProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <AuthField
      label="Password"
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      secureTextEntry={!showPassword}
      autoCapitalize="none"
      autoCorrect={false}
      autoComplete={autoComplete}
      right={
        <Pressable
          onPress={() => setShowPassword((value) => !value)}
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
  );
}

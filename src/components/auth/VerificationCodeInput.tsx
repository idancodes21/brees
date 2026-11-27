import { Text, TextInput, View } from "react-native";
import { colors } from "../../constants/theme";

type VerificationCodeInputProps = {
  value: string;
  onChangeText: (value: string) => void;
  editable?: boolean;
  centered?: boolean;
};

export default function VerificationCodeInput({
  value,
  onChangeText,
  editable = true,
  centered = false,
}: VerificationCodeInputProps) {
  if (centered) {
    return (
      <View
        className="w-full rounded-3xl px-5 py-3"
        style={{ backgroundColor: colors.white }}
      >
        <Text className="text-[10px]" style={{ color: colors.label }}>
          Verification code
        </Text>

        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder="000000"
          placeholderTextColor={colors.label}
          keyboardType="number-pad"
          textContentType="oneTimeCode"
          autoComplete="one-time-code"
          maxLength={6}
          autoFocus
          editable={editable}
          className="py-2 text-center text-2xl font-bold"
          style={{ color: colors.ink, letterSpacing: 8 }}
        />
      </View>
    );
  }

  return (
    <View
      className="flex-row items-center rounded-3xl px-5 py-2.5"
      style={{ backgroundColor: colors.white }}
    >
      <View className="flex-1">
        <Text className="text-[10px]" style={{ color: colors.label }}>
          Verification code
        </Text>

        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder="000000"
          placeholderTextColor={colors.label}
          keyboardType="number-pad"
          textContentType="oneTimeCode"
          autoComplete="one-time-code"
          maxLength={6}
          autoFocus
          editable={editable}
          className="py-1 text-sm"
          style={{ color: colors.ink }}
        />
      </View>
    </View>
  );
}

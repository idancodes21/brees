import { Text, TextInput, TextInputProps, View } from "react-native";
import { colors } from "../../constants/theme";

type AuthFieldProps = TextInputProps & {
  label: string;
  right?: React.ReactNode;
};

export default function AuthField({
  label,
  right,
  ...inputProps
}: AuthFieldProps) {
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

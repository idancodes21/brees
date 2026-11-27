import { ActivityIndicator, Text, TouchableOpacity } from "react-native";
import { colors } from "../../constants/theme";

type AuthButtonProps = {
  title: string;
  loading?: boolean;
  onPress: () => void;
  fullWidth?: boolean;
};

export default function AuthButton({
  title,
  loading = false,
  onPress,
  fullWidth = false,
}: AuthButtonProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={loading}
      className={`h-14 items-center justify-center rounded-full ${
        fullWidth ? "w-full" : "ml-6 flex-1"
      }`}
      style={{ backgroundColor: colors.background }}
    >
      {loading ? (
        <ActivityIndicator color={colors.white} />
      ) : (
        <Text className="text-sm font-bold" style={{ color: colors.white }}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
}

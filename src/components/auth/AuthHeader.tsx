import { Ionicons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";
import { colors } from "../../constants/theme";

type AuthHeaderProps = {
  title: string;
  onBack: () => void;
};

export default function AuthHeader({ title, onBack }: AuthHeaderProps) {
  return (
    <View className="mt-6 h-12 items-center justify-center px-4">
      <TouchableOpacity
        onPress={onBack}
        className="absolute left-4 h-9 w-9 items-center justify-center rounded-full"
        style={{ backgroundColor: colors.white }}
      >
        <Ionicons name="chevron-back" size={20} color={colors.ink} />
      </TouchableOpacity>

      <Text className="text-base font-bold text-[#131313]">{title}</Text>
    </View>
  );
}

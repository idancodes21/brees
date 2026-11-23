import { Text, View } from "react-native";
import "../global.css";

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center bg-red-600">
      <Text className="text-3xl font-bold text-white">Bress</Text>

      <Text className="mt-2 text-base text-green-400">
        NativeWind is working!
      </Text>
    </View>
  );
}

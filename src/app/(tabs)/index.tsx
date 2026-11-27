import { useClerk } from "@clerk/expo";
import { router } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

const Index = () => {
  const { signOut } = useClerk();

  const handleLogout = async () => {
    try {
      await signOut();
      router.replace("/(auth)/signin");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <View className="flex-1 items-center justify-center gap-4">
      <Text>index</Text>

      <TouchableOpacity
        onPress={handleLogout}
        className="rounded-xl bg-red-500 px-6 py-3"
      >
        <Text className="font-semibold text-white">Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Index;

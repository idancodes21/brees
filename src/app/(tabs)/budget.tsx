import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Image, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { toast } from "sonner-native";

const Budget = () => {
  const handleAddBudget = () => {
    toast.info("Coming soon!", {
      description: "Budget creation will be available soon.",
    });
  };

  return (
    <SafeAreaView className="flex-1 bg-[#2C14DD]" edges={["top"]}>
      <StatusBar style="light" />

      <View className="h-[220px] px-5">
        <View className="flex-row items-center justify-between h-12">
          <Pressable
            onPress={() => router.back()}
            className="w-9 h-9 rounded-full bg-white/15 items-center justify-center"
          >
            <Ionicons name="arrow-back" size={20} color="white" />
          </Pressable>

          <Text className="text-white font-semibold text-base">Budget</Text>

          <Pressable
            onPress={() =>
              toast.info("Coming soon!", {
                description: "More budget options will be available soon.",
              })
            }
            className="w-9 h-9 rounded-full bg-white/15 items-center justify-center"
          >
            <Ionicons name="ellipsis-horizontal" size={20} color="white" />
          </Pressable>
        </View>

        <View className="items-center mt-7">
          <Text className="text-white text-[30px] font-bold">0</Text>

          <Text className="text-white text-sm mt-2">You have no budget</Text>
        </View>
      </View>

      <View className="flex-1 bg-[#F4F6FF] rounded-t-[32px] px-6">
        <View className="flex-1 items-center justify-center">
          <View className="items-center justify-center mb-8">
            <Image
              source={require("../../../assets/images/budget/piggybank.png")}
              className="w-40 h-40"
              resizeMode="contain"
            />
          </View>

          <Text className="text-[#17145C] text-[25px] font-bold mb-2">
            Welcome
          </Text>

          <Text className="text-[#49458D] text-sm text-center leading-6 px-2">
            This is an overview of all your Brees account, so come back later.
          </Text>

          <Pressable
            onPress={handleAddBudget}
            className="bg-[#3215E8] rounded-full px-6 py-4 flex-row items-center justify-center mt-6"
          >
            <Ionicons name="add" size={19} color="white" />

            <Text className="text-white text-sm font-semibold ml-2">
              Add a new budget
            </Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Budget;

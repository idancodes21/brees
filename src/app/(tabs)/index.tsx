import { useUser } from "@clerk/expo";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { StatusBar } from "expo-status-bar";
import { Alert, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { colors } from "../../constants/theme";

const Index = () => {
  const { user } = useUser();

  const firstName = user?.firstName || "there";

  const handleAddAccount = () => {
    Alert.alert(
      "Connect an account",
      "Bank account connection will be available here soon.",
    );
  };

  return (
    <SafeAreaView
      className="flex-1"
      style={{ backgroundColor: colors.background }}
      edges={["top"]}
    >
      <StatusBar style="light" />

      {/* Header */}
      <View className="flex-row items-center justify-between px-6 pt-5">
        <View className="flex-1">
          <Text className="text-lg text-white">
            Hello <Text className="font-bold">{firstName}</Text>
          </Text>

          <Text className="mt-1 text-sm" style={{ color: colors.pill }}>
            Your finances are looking good
          </Text>
        </View>

        <View className="flex-row items-center gap-3">
          <Pressable
            onPress={() =>
              Alert.alert("Notifications", "No new notifications.")
            }
            className="h-11 w-11 items-center justify-center rounded-full"
            style={{ backgroundColor: colors.glow }}
          >
            <Ionicons
              name="notifications-outline"
              size={20}
              color={colors.white}
            />
          </Pressable>

          <Pressable
            onPress={() =>
              Alert.alert("Search", "Search will be available soon.")
            }
            className="h-11 w-11 items-center justify-center rounded-full"
            style={{ backgroundColor: colors.glow }}
          >
            <Ionicons name="search-outline" size={20} color={colors.white} />
          </Pressable>
        </View>
      </View>

      {/* Welcome Empty State */}
      <View className="flex-1 items-center justify-center px-8">
        <Image
          source={require("../../../assets/images/home/piggy-bank.png")}
          contentFit="contain"
          style={{ width: 180, height: 160 }}
        />

        <Text className="mt-8 text-center text-[28px] font-extrabold text-white">
          Welcome
        </Text>

        <Text
          className="mt-2 max-w-[300px] text-center text-sm leading-5"
          style={{ color: colors.pill }}
        >
          This is an overview of all your Brees account, so come back later
        </Text>

        <Pressable
          onPress={handleAddAccount}
          className="mt-7 h-[52px] flex-row items-center justify-center rounded-full px-7"
          style={{ backgroundColor: colors.pill }}
        >
          <Ionicons name="add" size={20} color={colors.ink} />

          <Text
            className="ml-1 text-sm font-bold"
            style={{ color: colors.ink }}
          >
            Add your account
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default Index;

import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { StatusBar as ExpoStatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  Text,
  useColorScheme,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { mockBanks } from "../../services/bank/bank.mock";
import { Bank } from "../../services/bank/bank.types";

export default function ConnectBankScreen() {
  const [selectedBank, setSelectedBank] = useState<Bank | null>(null);
  const colorScheme = useColorScheme();

  const handleContinue = () => {
    if (!selectedBank) return;

    router.push({
      pathname: "/(bank)/bank-authorize",
      params: { bankId: selectedBank.id },
    });
  };

  return (
    <SafeAreaView className="flex-1 bg-[#F8F7FC]" edges={["top", "bottom"]}>
      <ExpoStatusBar style={colorScheme === "dark" ? "light" : "dark"} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 24, paddingBottom: 40 }}
      >
        {/* Header */}
        <View className="flex-row items-center mb-8">
          <Pressable
            onPress={() => router.back()}
            className="w-11 h-11 rounded-full bg-white items-center justify-center"
          >
            <Ionicons name="arrow-back" size={22} color="#25213A" />
          </Pressable>

          <Text className="text-lg font-bold text-[#25213A] ml-4">
            Connect a bank
          </Text>
        </View>

        {/* Introduction */}
        <View className="mb-8">
          <Text className="text-3xl font-bold text-[#25213A] mb-3">
            Choose your bank
          </Text>

          <Text className="text-sm text-[#858197] leading-6">
            Select the bank account you'd like to connect to Bress. Your
            financial information will be used to help you manage your money.
          </Text>
        </View>

        {/* Bank List */}
        <View className="gap-3">
          {mockBanks.map((bank) => {
            const isSelected = selectedBank?.id === bank.id;

            return (
              <Pressable
                key={bank.id}
                onPress={() => setSelectedBank(bank)}
                className={`flex-row items-center p-4 rounded-2xl border ${
                  isSelected
                    ? "bg-[#F0EBFF] border-[#6B45C5]"
                    : "bg-white border-[#EEEAF3]"
                }`}
              >
                {/* Bank Initial */}
                <View className="w-12 h-12 rounded-xl bg-white items-center justify-center overflow-hidden">
                  <Image
                    source={bank.image}
                    className="w-10 h-10"
                    resizeMode="contain"
                  />
                </View>

                {/* Bank Name */}
                <View className="flex-1 ml-4">
                  <Text className="text-sm font-bold text-[#25213A]">
                    {bank.name}
                  </Text>
                  <Text className="text-xs text-[#9691A5] mt-1">
                    {bank.shortName}
                  </Text>
                </View>

                {/* Selection Indicator */}
                <Ionicons
                  name={isSelected ? "checkmark-circle" : "ellipse-outline"}
                  size={23}
                  color={isSelected ? "#6B45C5" : "#C5C0D0"}
                />
              </Pressable>
            );
          })}
        </View>
      </ScrollView>

      {/* Continue Button */}
      <View className="px-6 pb-8 pt-3 bg-[#F8F7FC]">
        <Pressable
          onPress={handleContinue}
          disabled={!selectedBank}
          className={`h-14 rounded-2xl items-center justify-center ${
            selectedBank ? "bg-[#6B45C5]" : "bg-[#C9C1DC]"
          }`}
        >
          <Text className="text-white font-bold text-base">Continue</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { StatusBar as ExpoStatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  Text,
  useColorScheme,
  View,
} from "react-native";

import { getDemoAccounts, mockBanks } from "../../services/bank/bank.mock";
import { saveConnectedDemoAccount } from "../../services/bank/bank.storage";
import { DemoBankAccount } from "../../services/bank/bank.types";

export default function BankAuthorizeScreen() {
  const { bankId } = useLocalSearchParams<{ bankId: string }>();
  const colorScheme = useColorScheme();

  const bank = mockBanks.find((item) => item.id === bankId);
  const accounts = getDemoAccounts(bankId ?? "");

  const [selectedAccount, setSelectedAccount] =
    useState<DemoBankAccount | null>(null);
  const [consent, setConsent] = useState(false);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 2,
    }).format(amount / 100);
  };

  const handleAuthorize = async () => {
    if (!selectedAccount || !consent) return;

    try {
      await saveConnectedDemoAccount(selectedAccount);

      Alert.alert(
        "Authorization successful",
        `Your demo ${bank?.shortName} account has been connected successfully.`,
        [
          {
            text: "Continue",
            onPress: () => router.replace("/(tabs)"),
          },
        ],
      );
    } catch {
      Alert.alert(
        "Connection failed",
        "We couldn't save your demo account. Please try again.",
      );
    }
  };

  if (!bank) {
    return (
      <View className="flex-1 bg-[#F8F7FC] items-center justify-center p-6">
        <ExpoStatusBar style={colorScheme === "dark" ? "light" : "dark"} />
        <Ionicons name="alert-circle-outline" size={48} color="#6B45C5" />
        <Text className="text-lg font-bold text-[#25213A] mt-4">
          Bank not found
        </Text>
        <Text className="text-sm text-[#858197] mt-2 text-center">
          We couldn't find the selected bank.
        </Text>
        <Pressable
          onPress={() => router.back()}
          className="bg-[#6B45C5] px-6 py-3 rounded-xl mt-6"
        >
          <Text className="text-white font-bold">Go back</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-[#F8F7FC]">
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
            Bank authorization
          </Text>
        </View>

        {/* Introduction */}
        <View className="mb-8">
          <Text className="text-3xl font-bold text-[#25213A] mb-3">
            Authorize your account
          </Text>

          <Text className="text-sm text-[#858197] leading-6">
            Select a demo account from {bank.name} to connect it securely to
            Bress.
          </Text>
        </View>

        {/* Selected Bank */}
        <View className="flex-row items-center bg-white p-4 rounded-2xl mb-7">
          <View className="w-12 h-12 rounded-xl bg-white items-center justify-center overflow-hidden">
            <Image
              source={bank.image}
              className="w-10 h-10"
              resizeMode="contain"
            />
          </View>

          <View className="flex-1 ml-4">
            <Text className="text-xs text-[#9691A5] mb-1">Selected bank</Text>
            <Text className="text-sm font-bold text-[#25213A]">
              {bank.name}
            </Text>
          </View>

          <Ionicons name="checkmark-circle" size={23} color="#6B45C5" />
        </View>

        {/* Account Selection */}
        <Text className="text-base font-bold text-[#25213A] mb-4">
          Choose an account
        </Text>

        <View className="gap-3">
          {accounts.map((account) => {
            const isSelected = selectedAccount?.id === account.id;

            return (
              <Pressable
                key={account.id}
                onPress={() => setSelectedAccount(account)}
                className={`p-4 rounded-2xl border ${
                  isSelected
                    ? "bg-[#F0EBFF] border-[#6B45C5]"
                    : "bg-white border-[#EEEAF3]"
                }`}
              >
                <View className="flex-row items-center">
                  <View className="flex-1">
                    <Text className="text-sm font-bold text-[#25213A]">
                      {account.accountName}
                    </Text>

                    <Text className="text-xs text-[#9691A5] mt-1">
                      {account.accountNumber}
                    </Text>
                  </View>

                  <Ionicons
                    name={isSelected ? "radio-button-on" : "radio-button-off"}
                    size={22}
                    color={isSelected ? "#6B45C5" : "#C5C0D0"}
                  />
                </View>

                <View className="mt-4">
                  <Text className="text-xs text-[#9691A5]">
                    Available balance
                  </Text>

                  <Text className="text-lg font-bold text-[#25213A] mt-1">
                    {formatCurrency(account.balance)}
                  </Text>
                </View>

                <Text className="text-xs text-[#9691A5] mt-3">
                  {account.accountType === "SAVINGS"
                    ? "Savings account"
                    : "Current account"}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Consent */}
        <Pressable
          onPress={() => setConsent((previous) => !previous)}
          className="flex-row items-start mt-6"
        >
          <Ionicons
            name={consent ? "checkbox" : "square-outline"}
            size={22}
            color={consent ? "#6B45C5" : "#9691A5"}
          />

          <Text className="flex-1 ml-3 text-xs text-[#858197] leading-5">
            I authorize Bress to access the selected demo account's balance and
            transaction history for this demonstration.
          </Text>
        </Pressable>
      </ScrollView>

      {/* Authorize Button */}
      <View className="px-6 pb-8 pt-3 bg-[#F8F7FC]">
        <Pressable
          onPress={handleAuthorize}
          disabled={!selectedAccount || !consent}
          className={`h-14 rounded-2xl items-center justify-center ${
            selectedAccount && consent ? "bg-[#6B45C5]" : "bg-[#C9C1DC]"
          }`}
        >
          <Text className="text-white font-bold text-base">
            Authorize & Connect
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

import { Ionicons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
    ActivityIndicator,
    Image,
    Pressable,
    ScrollView,
    Text,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { mockBanks } from "@/services/bank/bank.mock";
import { getConnectedDemoAccounts } from "@/services/bank/bank.storage";
import { DemoBankAccount } from "@/services/bank/bank.types";
import { formatCurrency } from "@/utils/formatCurrency";

const Accounts = () => {
  const [accounts, setAccounts] = useState<DemoBankAccount[]>([]);
  const [loading, setLoading] = useState(true);

  // Load saved accounts whenever this screen comes into focus
  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const loadAccounts = async () => {
        try {
          setLoading(true);

          const savedAccounts = await getConnectedDemoAccounts();

          if (isActive) {
            setAccounts(savedAccounts);
          }
        } catch (error) {
          console.error("Failed to load accounts:", error);
        } finally {
          if (isActive) {
            setLoading(false);
          }
        }
      };

      loadAccounts();

      return () => {
        isActive = false;
      };
    }, []),
  );

  // Calculate combined balance
  const totalBalance = accounts.reduce(
    (total, account) => total + account.balance,
    0,
  );

  const handleAddAccount = () => {
    router.push("/(bank)/connect-bank");
  };

  return (
    <SafeAreaView className="flex-1 bg-[#F8F7FC]" edges={["top", "bottom"]}>
      {/* Header */}
      <View className="h-14 flex-row items-center justify-center px-5">
        <Pressable
          onPress={() => router.replace("/(tabs)")}
          className="absolute left-5 w-9 h-9 rounded-full bg-white items-center justify-center"
        >
          <Ionicons name="arrow-back" size={20} color="#171717" />
        </Pressable>

        <Text className="text-base font-semibold text-[#171717]">Account</Text>
      </View>

      {/* Available balance */}
      <View className="items-center mt-10 mb-14">
        <Text className="text-[#A0A0B0] text-sm mb-2">
          Your available balance is
        </Text>

        <Text className="text-[#171717] text-[36px] font-bold">
          {formatCurrency(totalBalance)}
        </Text>
      </View>

      {/* Accounts list */}
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      >
        {loading ? (
          <View className="py-12 items-center">
            <ActivityIndicator size="small" color="#3215E8" />
            <Text className="text-gray-400 mt-3">Loading accounts...</Text>
          </View>
        ) : accounts.length > 0 ? (
          accounts.map((account) => {
            const bank = mockBanks.find((item) => item.id === account.bankId);

            return (
              <View
                key={account.id}
                className="flex-row items-center px-5 py-4 border-b border-[#EAEAF0]"
              >
                {/* Bank logo */}
                <View className="w-12 h-12 rounded-xl bg-white items-center justify-center overflow-hidden">
                  {bank ? (
                    <Image
                      source={bank.image}
                      className="w-10 h-10"
                      resizeMode="contain"
                    />
                  ) : (
                    <Ionicons
                      name="business-outline"
                      size={24}
                      color="#3215E8"
                    />
                  )}
                </View>

                {/* Bank name */}
                <Text className="flex-1 ml-4 text-sm font-semibold text-[#252525]">
                  {bank?.shortName ?? "Bank account"}
                </Text>

                {/* Account balance */}
                <Text className="text-sm font-medium text-[#252525]">
                  {formatCurrency(account.balance)}
                </Text>
              </View>
            );
          })
        ) : (
          <View className="items-center px-8 py-10">
            <Ionicons name="wallet-outline" size={42} color="#A0A0B0" />

            <Text className="text-base font-semibold text-[#252525] mt-4">
              No accounts connected
            </Text>

            <Text className="text-sm text-[#A0A0B0] text-center mt-2">
              Connect your bank account to see your available balance here.
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Add account button */}
      <View className="px-5 pt-4 pb-3">
        <Pressable
          onPress={handleAddAccount}
          className="h-16 rounded-full bg-[#3215E8] flex-row items-center justify-center"
        >
          <Ionicons name="add" size={20} color="#FFFFFF" />

          <Text className="text-white font-semibold text-sm ml-2">
            Add new account
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default Accounts;

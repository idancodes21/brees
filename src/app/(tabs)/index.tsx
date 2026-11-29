import { useUser } from "@clerk/expo";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useCallback, useEffect, useState } from "react";
import { Alert, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { colors } from "../../constants/theme";
import { mockBanks } from "../../services/bank/bank.mock";
import { getConnectedDemoAccounts } from "../../services/bank/bank.storage";
import { DemoBankAccount } from "../../services/bank/bank.types";

const Index = () => {
  const { user } = useUser();

  const [accounts, setAccounts] = useState<DemoBankAccount[]>([]);
  const [loading, setLoading] = useState(true);

  const firstName = user?.firstName || "there";

  const loadAccounts = useCallback(async () => {
    try {
      const connectedAccounts = await getConnectedDemoAccounts();
      setAccounts(connectedAccounts);
    } catch (error) {
      console.error("Failed to load accounts:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAccounts();
  }, [loadAccounts]);

  const handleAddAccount = () => {
    router.push("/(bank)/connect-bank");
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 2,
    }).format(amount / 100);
  };

  const totalBalance = accounts.reduce(
    (total, account) => total + account.balance,
    0,
  );

  return (
    <SafeAreaView
      className="flex-1"
      style={{ backgroundColor: colors.background }}
      edges={["top"]}
    >
      <StatusBar style="light" />

      {/* Header */}
      <View className="flex-row items-center justify-between px-6 pt-5 pb-6">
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

      {loading ? (
        <View className="flex-1 items-center justify-center">
          <Text className="text-sm text-white">Loading your accounts...</Text>
        </View>
      ) : accounts.length === 0 ? (
        /* Empty State */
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
            This is an overview of all your Bress accounts, so come back later.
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
      ) : (
        /* Connected Accounts Dashboard */
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 30 }}
        >
          {/* Available Balance Card */}
          <View
            className="rounded-[26px] p-5"
            style={{ backgroundColor: "#3214A5" }}
          >
            <View className="items-center">
              <View className="h-12 w-12 items-center justify-center rounded-full bg-white">
                <Ionicons name="wallet-outline" size={25} color="#4F1FB0" />
              </View>

              <Text className="mt-3 text-xs text-white/80">
                Your available balance is
              </Text>

              <Text className="mt-1 text-[30px] font-extrabold text-white">
                {formatCurrency(totalBalance)}
              </Text>

              <Text className="mt-2 text-center text-xs text-white/80">
                Across {accounts.length} connected{" "}
                {accounts.length === 1 ? "account" : "accounts"}
              </Text>
            </View>

            {/* Connected Bank List */}
            <View className="mt-7 gap-4">
              {accounts.map((account) => {
                const bank = mockBanks.find(
                  (item) => item.id === account.bankId,
                );

                return (
                  <View
                    key={account.id}
                    className="flex-row items-center justify-between"
                  >
                    <View className="flex-row items-center flex-1">
                      <View className="h-7 w-7 items-center justify-center rounded-lg bg-white">
                        {bank && (
                          <Image
                            source={bank.image}
                            contentFit="contain"
                            style={{ width: 22, height: 22 }}
                          />
                        )}
                      </View>

                      <Text
                        className="ml-3 text-xs font-medium text-white"
                        numberOfLines={1}
                      >
                        {bank?.shortName ?? "Bank"}
                      </Text>
                    </View>

                    <Text className="text-xs font-semibold text-white">
                      {formatCurrency(account.balance)}
                    </Text>
                  </View>
                );
              })}
            </View>

            <Pressable
              onPress={handleAddAccount}
              className="mt-6 flex-row items-center justify-center rounded-xl py-3"
              style={{ backgroundColor: "#4B2CC0" }}
            >
              <Ionicons name="add-circle-outline" size={18} color="white" />
              <Text className="ml-2 text-xs font-bold text-white">
                Add another account
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

export default Index;

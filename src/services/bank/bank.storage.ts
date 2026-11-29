import * as SecureStore from "expo-secure-store";
import { DemoBankAccount } from "./bank.types";

const STORAGE_KEY = "bress_demo_connected_accounts";

export const getConnectedDemoAccounts = async (): Promise<
  DemoBankAccount[]
> => {
  try {
    const storedAccounts = await SecureStore.getItemAsync(STORAGE_KEY);

    return storedAccounts ? JSON.parse(storedAccounts) : [];
  } catch (error) {
    console.error("Failed to retrieve connected accounts:", error);
    return [];
  }
};

export const saveConnectedDemoAccount = async (
  account: DemoBankAccount,
): Promise<void> => {
  try {
    const accounts = await getConnectedDemoAccounts();

    const alreadyConnected = accounts.some((item) => item.id === account.id);

    if (alreadyConnected) return;

    await SecureStore.setItemAsync(
      STORAGE_KEY,
      JSON.stringify([...accounts, account]),
    );
  } catch (error) {
    console.error("Failed to save connected account:", error);
    throw error;
  }
};

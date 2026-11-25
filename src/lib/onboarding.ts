import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "hasOnboarded";

export async function hasOnboarded(): Promise<boolean> {
  try {
    return (await AsyncStorage.getItem(KEY)) === "true";
  } catch {
    return false;
  }
}

export async function completeOnboarding() {
  try {
    await AsyncStorage.setItem(KEY, "true");
  } catch {}
}

export async function resetOnboarding() {
  try {
    await AsyncStorage.removeItem(KEY);
  } catch {}
}

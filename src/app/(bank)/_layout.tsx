import { Stack } from "expo-router";

export default function BankLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
        contentStyle: {
          backgroundColor: "#F8F7FC",
        },
      }}
    >
      <Stack.Screen name="connect-bank" />
      <Stack.Screen name="bank-authorize" />
      <Stack.Screen name="accounts" />
    </Stack>
  );
}

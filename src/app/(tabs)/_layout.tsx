import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

import { colors } from "@/constants/theme";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.white,
        tabBarInactiveTintColor: colors.pill,
        tabBarStyle: {
          backgroundColor: colors.background,
          borderTopWidth: 0,
          height: 95,
          paddingTop: 0,
          paddingBottom: 30,
          elevation: 0,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
          marginTop: 0,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "home" : "home-outline"}
              size={size}
              color={String(color ?? colors.white)}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="budget"
        options={{
          title: "Budget",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "pie-chart" : "pie-chart-outline"}
              size={size}
              color={String(color ?? colors.white)}
            />
          ),
          tabBarStyle: {
            backgroundColor: "#FFFFFF",
            borderTopColor: "#FFFFFF",
          },
          tabBarActiveTintColor: "#3215E8",
          tabBarInactiveTintColor: "#A0A0B0",
        }}
      />

      <Tabs.Screen
        name="insights"
        options={{
          title: "Insights",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "bar-chart" : "bar-chart-outline"}
              size={size}
              color={String(color ?? colors.white)}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "person" : "person-outline"}
              size={size}
              color={String(color ?? colors.white)}
            />
          ),
          tabBarStyle: {
            backgroundColor: "#FFFFFF",
            borderTopColor: "#FFFFFF",
          },
          tabBarActiveTintColor: "#3215E8",
          tabBarInactiveTintColor: "#A0A0B0",
        }}
      />
    </Tabs>
  );
}

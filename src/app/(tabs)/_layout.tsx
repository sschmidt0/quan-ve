import { useThemeColor } from "@/src/hooks/use-theme-color";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs } from "expo-router";

export default function RootLayout() {
  const backgroundColor = useThemeColor({}, "background");
  const activeIconColor = useThemeColor({}, "tabIconSelected");
  const defaultIconColor = useThemeColor({}, "tabIconDefault");

  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor },
        tabBarStyle: { backgroundColor },
        sceneStyle: { backgroundColor },
        tabBarActiveTintColor: activeIconColor,
        tabBarInactiveTintColor: defaultIconColor,
      }}
    >
      <Tabs.Screen
        name="favourites"
        options={{
          headerTitle: "Favourites",

          tabBarIcon: ({ color, size }) => (
            <Ionicons name="heart" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="arrivals"
        options={{
          headerTitle: "Arrivals",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="bus" color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}

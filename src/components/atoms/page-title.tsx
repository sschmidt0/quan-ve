import { useThemeColor } from "@/src/hooks/use-theme-color";
import Ionicons from "@expo/vector-icons/Ionicons";
import { StyleSheet, View } from "react-native";
import { ThemedText } from "../themed-text";

export interface PageTitleProps {
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
}

export const PageTitle = ({ title, icon }: PageTitleProps) => {
  const iconColour = useThemeColor({}, "icon");

  return (
    <View style={styles.container}>
      <Ionicons name={icon} size={24} color={iconColour} />
      <ThemedText style={styles.title}>{title}</ThemedText>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
});

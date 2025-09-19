import { TEXTS } from "@/src/constants/texts";
import Ionicons from "@expo/vector-icons/Ionicons";
import { StyleSheet } from "react-native";
import { ThemedText } from "../themed-text";
import { ThemedView } from "../themed-view";

export const EmptyListIndicator = () => {
  return (
    <ThemedView style={styles.iconBox}>
      <Ionicons name="cloud-offline-outline" size={32} />
      <ThemedText style={styles.muted}>{TEXTS.NO_REALTIME_DATA}</ThemedText>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  muted: {
    display: "flex",
    marginTop: 8,
    color: "#6B7280",
  },
  iconBox: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 20,
    height: 300,
  },
});

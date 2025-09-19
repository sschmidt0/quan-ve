import { STATUS_LABELS } from "@/src/constants/transport";
import { formatDelay } from "@/src/helper/functions/format-delay";
import { getStatusStyles } from "@/src/helper/functions/get-status-styles";
import { minutesFromUnix } from "@/src/helper/functions/minuts-from-unix";
import { Arrival } from "@/src/pods/arrival/arrival.model";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { getStatus } from "../../helper/functions/get-status";

export interface TransportCardProps {
  item: Arrival;
}

export const TransportCard: React.FC<TransportCardProps> = ({ item }) => {
  const mins =
    typeof item.minutes === "number"
      ? item.minutes
      : minutesFromUnix(item.unix);
  const delayText = formatDelay(item.delay);
  const statusKey = getStatus(item);
  const statusText = STATUS_LABELS[statusKey];
  const statusStyle = getStatusStyles(statusKey);

  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.route}>Línia {item.routeId}</Text>
        <Text style={styles.badge}>{item.source}</Text>
      </View>

      <Text style={styles.cardTitle}>{item.stopName ?? item.stopId}</Text>

      <View style={styles.rowSpace}>
        <Text style={styles.cardMeta}>
          ⏱️ {mins} min {delayText ? ` ${delayText}` : ""}
        </Text>
        <Text style={[styles.statusPill, statusStyle]}>{statusText}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  rowSpace: {
    marginTop: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  route: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1D4ED8",
  },
  badge: {
    backgroundColor: "#E5E7EB",
    color: "#374151",
    borderRadius: 999,
    overflow: "hidden",
    paddingHorizontal: 10,
    paddingVertical: 4,
    fontSize: 12,
  },
  cardTitle: {
    fontSize: 16,
    color: "#111827",
    marginBottom: 4,
  },
  cardMeta: {
    fontSize: 14,
    color: "#4B5563",
  },
  statusPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    overflow: "hidden",
    fontSize: 12,
    fontWeight: "600",
  },
});

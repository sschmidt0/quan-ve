import { EmptyListIndicator, TransportCard } from "@/src/components";
import { ThemedText } from "@/src/components/themed-text";
import { ThemedView } from "@/src/components/themed-view";
import React, { useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Platform,
  RefreshControl,
  StyleSheet,
  TextInput,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useArrival } from "./arrival.hook";

export const ArrivalComponent = () => {
  const insets = useSafeAreaInsets();
  const [stopId, setStopId] = useState("1001");
  const { data, isLoading, isFetching, refetch, error } = useArrival(stopId);

  const arrivals = useMemo(() => {
    const list = data?.arrivals ?? [];
    return [...list].sort((a, b) => a.unix - b.unix);
  }, [data]);

  return (
    <ThemedView
      style={
        (styles.container, { paddingTop: insets.top, paddingHorizontal: 8 })
      }
    >
      <ThemedText style={styles.title}>🚍 Arribades pròximes</ThemedText>
      {/* Selector de parada */}
      <ThemedView style={styles.row}>
        <ThemedText style={styles.label}>Parada (stop_id):</ThemedText>
        <TextInput
          value={stopId}
          onChangeText={setStopId}
          placeholder="p. ex. 1001"
          autoCorrect={false}
          autoCapitalize="none"
          keyboardType={Platform.select({
            ios: "numbers-and-punctuation",
            android: "numeric",
            default: "default",
          })}
          style={styles.input}
          onSubmitEditing={() => refetch()}
          returnKeyType="search"
        />
      </ThemedView>
      {/* Capçalera parada */}
      {!!data?.stopId && (
        <ThemedText style={styles.subtitle}>
          {data?.stopName
            ? `${data.stopName} (${data.stopId})`
            : `Parada ${data.stopId}`}
        </ThemedText>
      )}
      Estats de càrrega / error
      {(isLoading || (!data && isFetching)) && (
        <ThemedView style={styles.center}>
          <ActivityIndicator size="large" />
          <ThemedText style={styles.muted}>Carregant…</ThemedText>
        </ThemedView>
      )}
      {!!error && !isLoading && (
        <ThemedView style={styles.errorBox}>
          <ThemedText style={styles.errorTitle}>Error</ThemedText>
          <ThemedText style={styles.errorText}>
            {(error as Error).message || "Error desconegut"}
          </ThemedText>
        </ThemedView>
      )}
      {!!data && !error && (
        <FlatList
          data={arrivals}
          keyExtractor={(item) =>
            `${item.source}-${item.routeId}-${item.unix}-${item.stopId}`
          }
          refreshControl={
            <RefreshControl refreshing={isFetching} onRefresh={refetch} />
          }
          ListEmptyComponent={<EmptyListIndicator />}
          renderItem={({ item }) => {
            return <TransportCard item={item} />;
          }}
        />
      )}
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#F4F5F7",
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#4B5563",
    marginBottom: 8,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 10,
  },

  label: {
    fontSize: 14,
    color: "#374151",
    width: 140,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 10,
    paddingVertical: Platform.select({ ios: 10, android: 6 }),
    borderRadius: 8,
    fontSize: 16,
  },
  center: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 20,
  },
  muted: {
    color: "#6B7280",
    marginTop: 8,
  },
  errorBox: {
    backgroundColor: "#FEF2F2",
    borderColor: "#FCA5A5",
    borderWidth: 1,
    padding: 12,
    borderRadius: 10,
    marginTop: 6,
  },
  errorTitle: {
    color: "#991B1B",
    fontWeight: "700",
    marginBottom: 4,
  },
  errorText: {
    color: "#991B1B",
  },
});

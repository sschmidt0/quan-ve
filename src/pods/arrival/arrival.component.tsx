import { TransportCard } from "@/src/components";
import React, { useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Platform,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  View,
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
    <View
      style={
        (styles.container, { paddingTop: insets.top, paddingHorizontal: 8 })
      }
    >
      <Text style={styles.title}>🚍 Arribades pròximes</Text>
      {/* Selector de parada */}
      <View style={styles.row}>
        <Text style={styles.label}>Parada (stop_id):</Text>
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
      </View>
      {/* Capçalera parada */}
      {!!data?.stopId && (
        <Text style={styles.subtitle}>
          {data?.stopName
            ? `${data.stopName} (${data.stopId})`
            : `Parada ${data.stopId}`}
        </Text>
      )}
      Estats de càrrega / error
      {(isLoading || (!data && isFetching)) && (
        <View style={styles.center}>
          <ActivityIndicator size="large" />
          <Text style={styles.muted}>Carregant…</Text>
        </View>
      )}
      {!!error && !isLoading && (
        <View style={styles.errorBox}>
          <Text style={styles.errorTitle}>Error</Text>
          <Text style={styles.errorText}>
            {(error as Error).message || "Error desconegut"}
          </Text>
        </View>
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
          ListEmptyComponent={
            <Text style={styles.muted}>
              Sense dades en temps real per a aquesta parada.
            </Text>
          }
          renderItem={({ item }) => {
            return <TransportCard item={item} />;
          }}
        />
      )}
    </View>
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

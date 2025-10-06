import {
  EmptyListIndicator,
  PageTitle,
  SearchArea,
  TransportCardItem,
} from "@/src/components";
import { CurrentStopTitle } from "@/src/components/atoms/current-stop-title";
import { ThemedText } from "@/src/components/themed-text";
import { ThemedView } from "@/src/components/themed-view";
import { TEXTS } from "@/src/constants/texts";
import React, { useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Platform,
  RefreshControl,
  StyleSheet,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useArrival } from "./arrival.hook";

export interface ArrivalComponentProps {
  onSearchStop: (stopId: string) => void;
}

export const ArrivalComponent: React.FC<ArrivalComponentProps> = ({
  onSearchStop,
}) => {
  const insets = useSafeAreaInsets();

  const [stopId, setStopId] = useState("1001");
  const { data, isLoading, isFetching, refetch, error } = useArrival(stopId);

  const paddingTop = Platform.OS === "android" ? insets.top : 24;
  const hasStopSelected = !!data?.stopId;
  const showError = !!error && !isLoading;
  const showLoading = isLoading || (!data && isFetching);

  const arrivals = useMemo(() => {
    const list = data?.arrivals ?? [];
    return [...list].sort((a, b) => a.unix - b.unix);
  }, [data]);

  return (
    <ThemedView
      style={[styles.container, { paddingTop, paddingHorizontal: 8 }]}
    >
      <PageTitle title="Arribades pròximes" icon="bus" />
      <SearchArea
        stopId={stopId}
        setStopId={setStopId}
        searchStop={onSearchStop}
      />

      {hasStopSelected ? (
        <CurrentStopTitle stopName={data?.stopName} stopId={data?.stopId} />
      ) : (
        <ThemedText>{TEXTS.NO_STOP_SELECTED}</ThemedText>
      )}

      {showLoading && (
        <ThemedView style={styles.center}>
          <ActivityIndicator size="large" />
          <ThemedText style={styles.muted}>Carregant…</ThemedText>
        </ThemedView>
      )}
      {showError && (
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
            return <TransportCardItem item={item} />;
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
    display: "flex",
    gap: 16,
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

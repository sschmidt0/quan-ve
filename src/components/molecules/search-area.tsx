import { TEXTS } from "@/src/constants/texts";
import { StyleSheet } from "react-native";
import { SearchInput } from "../atoms/search-input";
import { ThemedText } from "../themed-text";
import { ThemedView } from "../themed-view";

export const SearchArea: React.FC<{
  stopId: string;
  setStopId: (id: string) => void;
  searchStop: (stopId: string) => void;
}> = ({ stopId, setStopId, searchStop }) => {
  return (
    <ThemedView style={styles.search}>
      <ThemedText style={styles.label}>{TEXTS.SEARCH_PLACEHOLDER}</ThemedText>
      <SearchInput
        isNumeric
        stopId={stopId}
        changeStop={setStopId}
        searchStop={searchStop}
      />
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  search: {
    gap: 8,
  },
  label: {
    fontSize: 14,
  },
});

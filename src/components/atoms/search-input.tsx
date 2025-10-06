import { TEXTS } from "@/src/constants/texts";
import React from "react";
import { Platform, StyleSheet, TextInput } from "react-native";

export interface SearchInputProps {
  isNumeric?: boolean;
  stopId: string;
  changeStop: (id: string) => void;
  searchStop: (id: string) => void;
}

export const SearchInput: React.FC<SearchInputProps> = ({
  isNumeric,
  stopId,
  changeStop,
  searchStop,
}) => {
  return (
    <TextInput
      value={stopId}
      onChangeText={changeStop}
      placeholder={TEXTS.SEARCH_PLACEHOLDER}
      autoCorrect={true}
      autoCapitalize="none"
      keyboardType={Platform.select({
        ios: isNumeric ? "numbers-and-punctuation" : "default",
        android: isNumeric ? "numeric" : "default",
        default: "default",
      })}
      style={styles.input}
      onSubmitEditing={() => searchStop(stopId)}
      returnKeyType="search"
    />
  );
};

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 10,
    paddingVertical: Platform.select({ ios: 10, android: 8 }),
    borderRadius: 8,
    fontSize: 16,
  },
  errorText: {
    color: "#991B1B",
  },
});

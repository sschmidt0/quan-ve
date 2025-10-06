import { StyleSheet } from "react-native";
import { ThemedText } from "../themed-text";

export interface CurrentStopTitleProps {
  stopName?: string;
  stopId: string;
}

export const CurrentStopTitle: React.FC<CurrentStopTitleProps> = ({
  stopName,
  stopId,
}) => {
  return (
    <ThemedText style={styles.subtitle}>
      {stopName ? `${stopName} (${stopId})` : `Parada ${stopId}`}
    </ThemedText>
  );
};

const styles = StyleSheet.create({
  subtitle: {
    fontSize: 14,
    marginBottom: 8,
  },
});

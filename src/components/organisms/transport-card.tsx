import { Arrival } from "@/src/helper/types";
import { View } from "react-native";
import { TransportCardItem } from "../molecules";

export interface TransportCardProps {
  items: Arrival[];
}

export const TransportCard: React.FC<TransportCardProps> = ({ items }) => {
  return (
    <View>
      {items.map((item) => (
        <TransportCardItem key={item.id} item={item} />
      ))}
    </View>
  );
};

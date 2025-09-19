import { mockArrivals } from "@/src/db/arrivals";
import { StopDTO } from "@/src/infra/dto/stop.dto";

const USE_MOCK = true;

export const fetchArrivals = async (stopId: string): Promise<StopDTO> => {
  if (USE_MOCK) {
    return {
      stopId,
      stopName: mockArrivals[0].stopName,
      arrivals: mockArrivals,
    };
  }
  const res = await fetch(
    `${process.env.EXPO_PUBLIC_API_BASE}/arrivals/${encodeURIComponent(stopId)}`
  );
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return (await res.json()) as StopDTO;
};

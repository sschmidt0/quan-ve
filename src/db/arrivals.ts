import { Arrival } from "@/pods/arrival/arrival.model";

export const mockArrivals: Arrival[] = [
  {
    source: "AMB",
    routeId: "L63",
    tripId: "AMB-123",
    stopId: "1001",
    stopName: "Ctra. Esplugues - Av. Barcelona",
    unix: Math.floor(Date.now() / 1000) + 180, // dentro de 3 min
    minutes: 3,
    delay: 60,
    scheduleRelationship: "SCHEDULED",
  },
  {
    source: "TRAM",
    routeId: "T3",
    tripId: "TRAM-456",
    stopId: "1001",
    stopName: "Ctra. Esplugues - Av. Barcelona",
    unix: Math.floor(Date.now() / 1000) + 600, // dentro de 10 min
    minutes: 10,
    delay: 0,
    scheduleRelationship: "SCHEDULED",
  },
  {
    source: "FGC",
    routeId: "S4",
    tripId: "FGC-789",
    stopId: "1001",
    stopName: "Ctra. Esplugues - Av. Barcelona",
    unix: Math.floor(Date.now() / 1000) + 1200, // dentro de 20 min
    minutes: 20,
    delay: -120, // adelantado 2 min
    scheduleRelationship: "SCHEDULED",
  },
];

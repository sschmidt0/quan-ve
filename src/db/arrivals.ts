import { Arrival } from "../helper/types";

export const mockArrivals: Arrival[] = [
  {
    id: "1",
    source: "AMB",
    routeId: "L63",
    tripId: "AMB-123",
    stopId: "1001",
    stopName: "Ctra. Esplugues - Av. Barcelona",
    unix: Math.floor(Date.now() / 1000) + 180, // dins de 3 min
    minutes: 3,
    delay: 60, // +1 min retard
    scheduleRelationship: "SCHEDULED",
  },
  {
    id: "2",
    source: "TRAM",
    routeId: "T3",
    tripId: "TRAM-456",
    stopId: "1001",
    stopName: "Ctra. Esplugues - Av. Barcelona",
    unix: Math.floor(Date.now() / 1000) + 600, // dins de 10 min
    minutes: 10,
    delay: 0, // en hora
    scheduleRelationship: "SCHEDULED",
  },
  {
    id: "3",
    source: "FGC",
    routeId: "S4",
    tripId: "FGC-789",
    stopId: "1001",
    stopName: "Ctra. Esplugues - Av. Barcelona",
    unix: Math.floor(Date.now() / 1000) + 1200, // dins de 20 min
    minutes: 20,
    delay: -120, // avançat 2 min
    scheduleRelationship: "SCHEDULED",
  },
  {
    id: "4",
    source: "AMB",
    routeId: "L79",
    tripId: "AMB-321",
    stopId: "1002",
    stopName: "Av. Generalitat - Rambla",
    unix: Math.floor(Date.now() / 1000) + 900, // dins de 15 min
    minutes: 15,
    delay: 300, // +5 min retard
    scheduleRelationship: "SCHEDULED",
  },
  {
    id: "5",
    source: "TRAM",
    routeId: "T2",
    tripId: "TRAM-654",
    stopId: "1002",
    stopName: "Av. Generalitat - Rambla",
    unix: Math.floor(Date.now() / 1000) + 300, // dins de 5 min
    minutes: 5,
    delay: 0,
    scheduleRelationship: "SKIPPED", // cancel·lat
  },
  {
    id: "6",
    source: "FGC",
    routeId: "R6",
    tripId: "FGC-987",
    stopId: "1003",
    stopName: "Sant Feliu | Plaça Estació",
    unix: Math.floor(Date.now() / 1000) + 2400, // dins de 40 min
    minutes: 40,
    delay: 900, // +15 min retard
    scheduleRelationship: "SCHEDULED",
  },
];

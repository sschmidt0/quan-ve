export type StopDTO = {
  stopId: string;
  stopName?: string;
  arrivals: (ArrivalDTO & { id: string })[];
};

export type ArrivalDTO = {
  source: "AMB" | "TRAM" | "FGC";
  routeId: string;
  tripId?: string;
  stopId: string;
  stopName?: string;
  unix: number; // segons UNIX (UTC)
  minutes?: number; // si el backend el calcula; sinó el calculem aquí
  delay?: number | null; // segons (+ retard, - avanç)
  scheduleRelationship?: string; // "SCHEDULED" | "SKIPPED" | ...
};

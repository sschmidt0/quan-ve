import { STATUS_LABELS } from "@/src/constants/transport";
import { Arrival } from "@/src/helper/types/arrival.model";
import { STATUS } from "../types/status.model";

export const getStatus = (a: Arrival): keyof typeof STATUS_LABELS => {
  // Si el GTFS marca la parada com SKIPPED, ho considerem cancel·lat
  if (
    a.scheduleRelationship &&
    a.scheduleRelationship.toUpperCase() === "SKIPPED"
  ) {
    return STATUS.CANCELLED;
  }
  // more than one minute delay
  if (typeof a.delay === "number" && a.delay > 60) {
    return STATUS.DELAYED;
  }
  return STATUS.ON_TIME;
};

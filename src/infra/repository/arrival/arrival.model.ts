import { ArrivalDTO } from "@/infra/dto/stop.dto";

export interface Repository {
  getArrivalData(): Promise<ArrivalDTO>;
}

// import { env } from "core/environment";

import { ArrivalDTO } from "@/infra/dto/stop.dto";
import { http } from "../../http";
import { Repository } from "./arrival.model";

// const END_POINT = `${env.ffpApiURL}/users`;

export const ArrivalRepository: Repository = {
  getArrivalData: () => {
    const url = "http://192.168.1.100:3001";
    return http.get<ArrivalDTO>(url);
  },
};

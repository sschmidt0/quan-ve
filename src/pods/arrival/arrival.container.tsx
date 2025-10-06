import { ArrivalComponent } from "./arrival.component";

export const ArrivalContainer = () => {
  const handleSearchStop = (stopId: string) => {
    console.log("Searching for stop:", stopId);
  };

  return <ArrivalComponent onSearchStop={handleSearchStop} />;
};

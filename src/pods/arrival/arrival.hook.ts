import { useQuery } from "@tanstack/react-query";
import { fetchArrivals } from "./arrival.adapter";

export const useArrival = (stopId: string) => {
  const { data, isLoading, isFetching, refetch, error } = useQuery({
    queryKey: ["arrivals", stopId],
    queryFn: () => fetchArrivals(stopId),
    refetchInterval: 20000, // automatic refetch every 20s
    staleTime: 5000,
  });

  return {
    data,
    isLoading,
    isFetching,
    refetch,
    error,
  };
};

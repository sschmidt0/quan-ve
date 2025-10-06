import { useQuery } from "@tanstack/react-query";
import { fetchFavourites } from "./favourites.adapter";

export const useFavourites = (stopId: string) => {
  const { data, isLoading, isFetching, refetch, error } = useQuery({
    queryKey: ["arrivals", stopId],
    queryFn: () => fetchFavourites(stopId),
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

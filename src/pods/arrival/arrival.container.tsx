import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ArrivalComponent } from "./arrival.component";

export const ArrivalContainer = () => {
  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <ArrivalComponent />
    </QueryClientProvider>
  );
};

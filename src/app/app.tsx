import { QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider } from "react-router";
import { useState } from "react";
import { createQueryClient } from "@/lib/query-client";
import { router } from "@/app/router";

export function App() {
  // Created in state so React Fast Refresh does not discard the cache.
  const [queryClient] = useState(createQueryClient);

  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}

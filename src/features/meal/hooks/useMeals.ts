import { useQuery } from "@tanstack/react-query";

import api from "@/lib/axios";
import { type MealResponse } from "@/features/meal/utils/types";

const useMeals = (search: string | null) =>
  useQuery<MealResponse[], Error>({
    queryKey: ["meals", { search: search || "a" }],
    queryFn: async () => {
      const { data } = await api.get("/search.php", {
        params: {
          s: search || "a",
        },
      });
      return data;
    },
  });

export default useMeals;

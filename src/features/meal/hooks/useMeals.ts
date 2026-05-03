import { useQuery } from "@tanstack/react-query";

import api from "@/lib/axios";
import { type MealResponse } from "@/features/meal/utils/types";

const useMeals = () =>
  useQuery<MealResponse[], Error>({
    queryKey: ["meals"],
    queryFn: async () => {
      const { data } = await api.get("/search.php", {
        params: {
          f: "a",
        },
      });
      return data;
    },
  });

export default useMeals;

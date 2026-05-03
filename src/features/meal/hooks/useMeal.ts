import { useQuery } from "@tanstack/react-query";

import api from "@/lib/axios";
import { type Meal } from "@/features/meal/utils/types";

const useMeal = (id: string) =>
  useQuery<{ meals: Meal[] }, Error>({
    queryKey: ["meals", id],
    queryFn: async () => {
      const { data } = await api.get("/lookup.php", {
        params: {
          i: id,
        },
      });
      return data;
    },
  });

export default useMeal;

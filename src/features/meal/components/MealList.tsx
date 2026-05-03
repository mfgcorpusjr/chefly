import { useSearchParams } from "react-router";

import useMeals from "@/features/meal/hooks/useMeals";

export default function MealList() {
  const [searchParams] = useSearchParams();
  const { data } = useMeals(searchParams.get("search"));
  console.log(data);

  return <div>MealList</div>;
}

import { useSearchParams } from "react-router";

import Spinner from "@/components/Spinner";
import PlaceholderText from "@/components/PlaceholderText";
import MealListItem from "@/features/meal/components/MealListItem";

import useMeals from "@/features/meal/hooks/useMeals";

export default function MealList() {
  const [searchParams] = useSearchParams();
  const { data, isLoading, error } = useMeals(searchParams.get("search"));

  if (isLoading) {
    return <Spinner />;
  }

  if (error) {
    return <PlaceholderText text={error.message} />;
  }

  if (!data?.meals) {
    return <PlaceholderText text="No meal found" />;
  }

  return (
    <ul className="py-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
      {data?.meals?.map((meal) => (
        <MealListItem key={meal.idMeal} meal={meal} />
      ))}
    </ul>
  );
}

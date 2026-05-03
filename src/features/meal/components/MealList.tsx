import useMeals from "@/features/meal/hooks/useMeals";

export default function MealList() {
  const { data } = useMeals();
  console.log(data);

  return <div>MealList</div>;
}

import { Link } from "react-router";

import { Card, CardContent } from "@/components/ui/card";

import { type Meal } from "@/features/meal/utils/types";

type Props = {
  meal: Meal;
};

export default function MealListItem({ meal }: Props) {
  return (
    <Link to={`/meals/${meal.idMeal}`}>
      <Card className="group p-0 overflow-hidden">
        <CardContent className="relative p-0">
          <img
            src={`${meal.strMealThumb}/medium`}
            alt={meal.strMeal}
            className="w-full object-cover brightness-75 group-hover:brightness-100 group-hover:scale-105 transition-all duration-300"
          />

          <div className="w-full absolute bottom-0 p-2">
            <h4 className="text-white text-center font-semibold bottom-0">
              {meal.strMeal}
            </h4>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

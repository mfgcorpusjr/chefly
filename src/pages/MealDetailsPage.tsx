import { useParams, Navigate, Link } from "react-router";
import { LucideMoveLeft } from "lucide-react";

import { Card, CardHeader, CardContent } from "@/components/ui/card";
import Spinner from "@/components/Spinner";
import PlaceholderText from "@/components/PlaceholderText";
import YoutubeLink from "@/features/meal/components/YoutubeLink";
import Instructions from "@/features/meal/components/Instructions";

import useMeal from "@/features/meal/hooks/useMeal";

export default function MealDetailsPage() {
  const { id } = useParams();
  const { data, isLoading, error } = useMeal(id!);

  if (isLoading) {
    return <Spinner />;
  }

  if (error) {
    return <PlaceholderText text={error.message} />;
  }

  if (!(data?.meals instanceof Array)) {
    return <Navigate to="/" />;
  }

  const meal = data.meals[0];

  return (
    <main className="py-8">
      <div className="max-w-2xl mx-auto space-y-8">
        <Link
          to="/"
          className="flex items-center gap-2 text-xs text-muted-foreground"
        >
          <LucideMoveLeft />
          Back to home
        </Link>

        <Card className="pt-0">
          <CardHeader className="relative p-0">
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
              className="w-full h-72 object-cover"
            />

            <YoutubeLink link={meal.strYoutube} />
          </CardHeader>

          <CardContent className="space-y-4">
            <h4 className="text-xl font-bold">{meal.strMeal}</h4>

            <div className="space-y-2">
              <h4 className="italic">Instructions</h4>

              <Instructions text={meal.strInstructions} />
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

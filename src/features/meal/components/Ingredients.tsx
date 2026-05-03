import { Badge } from "@/components/ui/badge";

import { type Meal } from "@/features/meal/utils/types";

type Props = {
  meal: Meal;
};

export default function Ingredients({ meal }: Props) {
  const getValues = (str: string) => {
    return Object.keys(meal)
      .filter((key) => key.startsWith(str))
      .map((key) => meal[key as keyof typeof meal])
      .filter((value) => value && value.trim());
  };

  const measures = getValues("strMeasure");
  const ingredients = getValues("strIngredient");

  const data = measures
    .map((measure, index) => `${measure || ""} ${ingredients[index] || ""}`)
    .filter((value) => value.trim());

  return (
    <div className="space-y-2">
      <h4 className="italic">Ingredients</h4>

      <div className="flex flex-wrap items-center gap-2">
        {data.map((d, index) => (
          <Badge key={index} variant="secondary">
            {d}
          </Badge>
        ))}
      </div>
    </div>
  );
}

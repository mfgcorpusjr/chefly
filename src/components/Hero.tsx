import { Badge } from "@/components/ui/badge";
import SearchMealForm from "@/features/meal/components/SearchMealForm";

export default function Hero() {
  return (
    <section className="py-24 flex flex-col justify-center items-center gap-8 text-center">
      <a href="https://www.themealdb.com/" target="_blank">
        <Badge variant="outline">Powered by: TheMealDB</Badge>
      </a>

      <h2 className="max-w-xl text-4xl md:text-5xl font-black tracking-tight">
        Become the <span className="text-primary italic">Best Cook</span> You
        Know.
      </h2>

      <h4 className="max-w-2xl text-lg text-muted-foreground font-thin">
        Unlock the science of flavor and the techniques behind your favorite
        dishes with step-by-step masterclasses.
      </h4>

      <SearchMealForm />
    </section>
  );
}

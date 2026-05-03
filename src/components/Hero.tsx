import { LucideSearch } from "lucide-react";

import { ButtonGroup } from "@/components/ui/button-group";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Hero() {
  return (
    <section className="py-24 flex flex-col justify-center items-center gap-8 text-center">
      <h2 className="max-w-xl text-4xl md:text-5xl font-black tracking-tight">
        Become the <span className="text-primary italic">Best Cook</span> You
        Know.
      </h2>

      <h4 className="max-w-2xl text-lg text-muted-foreground font-thin">
        Unlock the science of flavor and the techniques behind your favorite
        dishes with step-by-step masterclasses.
      </h4>

      <ButtonGroup className="max-w-2xl w-full">
        <Input placeholder="Search for anything..." className="p-5 md:p-6" />
        <Button className="p-5 md:p-6">
          <LucideSearch /> Search
        </Button>
      </ButtonGroup>
    </section>
  );
}

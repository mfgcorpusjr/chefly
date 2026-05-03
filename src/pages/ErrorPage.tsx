import { Link } from "react-router";
import { LucideHouse } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function ErrorPage() {
  return (
    <main className="min-h-screen flex flex-col justify-center items-center gap-4 text-center">
      <h2 className="text-7xl font-black">404</h2>

      <p className="font-semibold">Page not found</p>

      <p className="text-xs text-muted-foreground">
        Oops! The page you're looking for seems to have vanished into the void.
      </p>

      <Button asChild>
        <Link to="/">
          <LucideHouse /> Go home
        </Link>
      </Button>
    </main>
  );
}

import { useState } from "react";
import { useSearchParams } from "react-router";
import { LucideSearch } from "lucide-react";

import { ButtonGroup } from "@/components/ui/button-group";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function SearchMealForm() {
  const [search, setSearch] = useState("");
  const [_, setSearchParams] = useSearchParams();

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSearchParams(search.trim() ? { search: search.trim() } : undefined);
  };

  return (
    <form className="max-w-2xl w-full" onSubmit={handleSubmit}>
      <ButtonGroup className="w-full">
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search for anything..."
          className="p-5 md:p-6"
        />

        <Button className="p-5 md:p-6">
          <LucideSearch /> Search
        </Button>
      </ButtonGroup>
    </form>
  );
}

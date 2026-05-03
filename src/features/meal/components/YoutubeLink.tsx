import { LucideLink } from "lucide-react";

import { Button } from "@/components/ui/button";

type Props = {
  link?: string;
};

export default function YoutubeLink({ link }: Props) {
  if (!link) {
    return null;
  }

  return (
    <Button
      asChild
      variant="secondary"
      size="icon-sm"
      className="absolute top-4 right-4 rounded-full"
    >
      <a href={link} target="_blank">
        <LucideLink />
      </a>
    </Button>
  );
}

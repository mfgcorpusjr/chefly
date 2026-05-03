import parse from "html-react-parser";

type Props = {
  text: string;
};

export default function Instructions({ text }: Props) {
  return (
    <p className="text-muted-foreground leading-6">
      {parse(text.replace(/\r\n/g, "<br />"))}
    </p>
  );
}

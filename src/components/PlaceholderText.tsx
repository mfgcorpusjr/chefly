type Props = {
  text: string;
};

export default function PlaceholderText({ text }: Props) {
  return <p className="text-sm text-muted-foreground text-center">{text}</p>;
}

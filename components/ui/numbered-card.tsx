type NumberedCardProps = {
  as?: "article" | "li";
  number: number;
  title: string;
  description: string;
};

export default function NumberedCard({
  as: Tag = "article",
  number,
  title,
  description,
}: NumberedCardProps) {
  return (
    <Tag className="min-h-0 rounded-3xl border border-primary/20 bg-secondary/88 p-7 even:bg-primary even:text-secondary md:min-h-65">
      <span
        className="mb-9 grid size-11 place-items-center rounded-full border border-current text-[0.78rem] font-extrabold md:mb-14.5"
        aria-hidden="true"
      >
        {String(number).padStart(2, "0")}
      </span>
      <h3 className="mb-2 text-[1.35rem] font-bold">{title}</h3>
      <p className="opacity-80">{description}</p>
    </Tag>
  );
}

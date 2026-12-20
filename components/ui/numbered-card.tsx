import type { IconType } from "react-icons";

type NumberedCardProps = {
  as?: "article" | "li";
  number?: number;
  icon?: IconType;
  title: string;
  description: string;
};

export default function NumberedCard({
  as: Tag = "article",
  number,
  icon: Icon,
  title,
  description,
}: NumberedCardProps) {
  return (
    <Tag className="group min-h-0 rounded-xl border border-primary/20 bg-secondary/88 p-7 text-center even:bg-primary even:text-secondary md:min-h-65">
      <span
        className="mx-auto mb-6 grid size-24 place-items-center rounded-full bg-primary/10 text-[0.95rem] font-extrabold text-primary group-even:bg-secondary/15 group-even:text-secondary"
        aria-hidden="true"
      >
        {Icon ? <Icon className="size-10" /> : String(number).padStart(2, "0")}
      </span>
      <h3 className="mb-2 text-[1.35rem] font-bold text-primary group-even:text-secondary">
        {title}
      </h3>
      <p className="opacity-80">{description}</p>
    </Tag>
  );
}

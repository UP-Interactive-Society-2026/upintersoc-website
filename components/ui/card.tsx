import type { IconType } from "react-icons";

export type CardProps = {
  icon: IconType;
  title: string;
  description: string;
};

export default function Card({ icon: Icon, title, description }: CardProps) {
  return (
    <li className="group rounded-xl border border-primary/20 bg-secondary/88 p-7 text-center even:bg-primary even:text-secondary">
      <span
        className="mx-auto mb-6 grid size-16 place-items-center rounded-full bg-primary/10 text-primary group-even:bg-secondary/15 group-even:text-secondary"
        aria-hidden="true"
      >
        <Icon className="size-7" />
      </span>
      <h3 className="mb-2 text-card text-primary group-even:text-secondary">
        {title}
      </h3>
      <p className="text-balance opacity-80">{description}</p>
    </li>
  );
}

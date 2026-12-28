import {
  LuCode,
  LuEye,
  LuGlobe,
  LuHandshake,
  LuHeart,
  LuLightbulb,
  LuShieldCheck,
  LuTarget,
  LuUsers,
} from "react-icons/lu";

// Files in content/ choose an icon by name, so a new card cannot get a missing
// or wrong icon. The type check rejects a name that is not in this list.
const icons = {
  code: LuCode,
  eye: LuEye,
  globe: LuGlobe,
  handshake: LuHandshake,
  heart: LuHeart,
  lightbulb: LuLightbulb,
  shield: LuShieldCheck,
  target: LuTarget,
  users: LuUsers,
};

export type CardProps = {
  icon: keyof typeof icons;
  title: string;
  description: string;
};

export function Card({ icon, title, description }: CardProps) {
  const Icon = icons[icon];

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

const headingStyles = {
  h1: "text-[clamp(3.2rem,8vw,7.5rem)] leading-[0.94] tracking-[-0.06em] max-sm:text-[3.25rem]",
  h2: "text-[clamp(2rem,5vw,4.2rem)] leading-[1.05] tracking-[-0.04em]",
};

const tones = {
  light: { eyebrow: "text-blue", heading: "text-primary" },
  dark: { eyebrow: "text-accent", heading: "text-secondary" },
};

type Tone = keyof typeof tones;

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  id?: string;
  as?: keyof typeof headingStyles;
  tone?: Tone;
};

export function Eyebrow({
  children,
  tone = "light",
}: {
  children: string;
  tone?: Tone;
}) {
  return (
    <p
      className={`mb-3 text-[0.78rem] font-extrabold tracking-[0.14em] uppercase ${tones[tone].eyebrow}`}
    >
      {children}
    </p>
  );
}

export default function SectionHeading({
  eyebrow,
  title,
  id,
  as: Tag = "h2",
  tone = "light",
}: SectionHeadingProps) {
  return (
    <>
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <Tag id={id} className={`${headingStyles[Tag]} ${tones[tone].heading}`}>
        {title}
      </Tag>
    </>
  );
}

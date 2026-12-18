const headingStyles = {
  h1: "text-[clamp(3.2rem,8vw,7.5rem)] leading-[0.94] tracking-[-0.06em] max-sm:text-[3.25rem]",
  h2: "text-[clamp(2rem,5vw,4.2rem)] leading-[1.05] tracking-[-0.04em]",
};

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  id?: string;
  as?: keyof typeof headingStyles;
};

export function Eyebrow({ children }: { children: string }) {
  return (
    <p className="mb-3 text-[0.78rem] font-extrabold tracking-[0.14em] uppercase">
      {children}
    </p>
  );
}

export default function SectionHeading({
  eyebrow,
  title,
  id,
  as: Tag = "h2",
}: SectionHeadingProps) {
  return (
    <>
      <Eyebrow>{eyebrow}</Eyebrow>
      <Tag id={id} className={headingStyles[Tag]}>
        {title}
      </Tag>
    </>
  );
}

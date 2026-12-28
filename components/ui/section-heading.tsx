export function Eyebrow({ children }: { children: string }) {
  return (
    <p className="mb-3 text-label font-extrabold tracking-[0.14em] text-blue uppercase">
      {children}
    </p>
  );
}

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  id: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  id,
}: SectionHeadingProps) {
  return (
    <>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={id} className="text-section text-primary">
        {title}
      </h2>
    </>
  );
}

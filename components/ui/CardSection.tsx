import { Card, type CardProps } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";

// Long text needs wide cards, so only the four short cards use two columns on
// tablets.
const columnStyles = {
  2: "lg:auto-rows-fr lg:grid-cols-2",
  3: "auto-rows-fr lg:grid-cols-3",
  4: "auto-rows-fr sm:grid-cols-2 lg:grid-cols-4",
};

type CardSectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  columns: keyof typeof columnStyles;
  cards: CardProps[];
};

export function CardSection({
  id,
  eyebrow,
  title,
  columns,
  cards,
}: CardSectionProps) {
  return (
    <section aria-labelledby={id}>
      <SectionHeading eyebrow={eyebrow} title={title} id={id} />
      <ul className={`mt-9 grid grid-cols-1 gap-4.5 ${columnStyles[columns]}`}>
        {cards.map((card) => (
          <Card key={card.title} {...card} />
        ))}
      </ul>
    </section>
  );
}

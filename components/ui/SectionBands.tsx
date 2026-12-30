import { Children, type ReactNode } from "react";

type SectionBandsProps = {
  children: ReactNode;
};

export function SectionBands({ children }: SectionBandsProps) {
  // toArray drops false and null, so a hidden section cannot break the
  // alternation. The wrapper keeps the hero out of the odd and even count.
  return (
    <div>
      {Children.toArray(children).map((section, index) => (
        <div key={index} className="py-section odd:bg-primary/5">
          {section}
        </div>
      ))}
    </div>
  );
}

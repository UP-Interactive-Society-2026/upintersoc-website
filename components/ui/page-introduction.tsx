import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/section-heading";

type PageIntroductionProps = {
  eyebrow?: string;
  title: string;
  introduction: string;
  children?: ReactNode;
};

export default function PageIntroduction({
  eyebrow,
  title,
  introduction,
  children,
}: PageIntroductionProps) {
  return (
    <div>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h1 className="max-w-160 text-title text-primary">{title}</h1>
      <p className="mt-6 max-w-lead text-lead text-blue">{introduction}</p>
      {children && <div className="mt-8">{children}</div>}
    </div>
  );
}

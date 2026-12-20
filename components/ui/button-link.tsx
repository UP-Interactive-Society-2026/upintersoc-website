import Link from "next/link";
import type { ComponentProps } from "react";

export default function ButtonLink({
  className = "",
  ...props
}: ComponentProps<typeof Link>) {
  return (
    <Link
      className={`inline-flex min-h-12.5 items-center justify-center gap-2 rounded-full border-2 border-primary bg-primary px-5.5 py-3.25 font-extrabold text-secondary transition hover:-translate-y-0.5 hover:bg-transparent hover:text-primary ${className}`}
      {...props}
    />
  );
}

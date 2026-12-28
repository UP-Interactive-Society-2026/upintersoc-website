import Image from "next/image";
import { site } from "@/content/site";

// Decorative: the menu already shows the logo at every screen size. The two
// bands are shadows, which take no space in the layout, so the 40 pixel right
// margin makes the outer band end at the edge of the content.
export function LogoEmblem({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`mr-10 grid size-80 shrink-0 place-items-center rounded-full border border-blue/35 bg-secondary shadow-[0_0_0_20px_color-mix(in_srgb,var(--color-teal)_8%,transparent),0_0_0_40px_color-mix(in_srgb,var(--color-green)_10%,transparent)] xl:size-96 ${className}`}
    >
      <Image
        src={site.logo}
        alt=""
        width={288}
        height={288}
        className="size-60 object-contain xl:size-72"
      />
    </div>
  );
}

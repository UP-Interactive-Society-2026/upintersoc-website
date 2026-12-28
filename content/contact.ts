const address =
  "University of the Philippines Tacloban College, Tacloban City, Philippines, 6500";

type SocialLink = {
  icon: "facebook" | "instagram" | "x";
  label: string;
  href: string;
};

const socialLinks: SocialLink[] = [
  {
    icon: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/upintersoc",
  },
  {
    icon: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/upintersoc",
  },
  { icon: "x", label: "X", href: "https://x.com/upintersoc" },
];

export const contact = {
  email: "upintersoc2016@gmail.com",
  address,
  map: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
  social_links: socialLinks,
};

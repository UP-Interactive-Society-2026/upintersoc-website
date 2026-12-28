import type { CardProps } from "@/components/ui/Card";

export const home = {
  headline: "Uniting Computer Science students at UP Tacloban",
  introduction:
    "UP Interactive Society is the Computer Science student organization at UP Tacloban.",
  activities: [
    {
      icon: "code",
      title: "Build skills",
      description:
        "We organize educational activities in mathematics, programming, and information technology.",
    },
    {
      icon: "users",
      title: "Build camaraderie",
      description:
        "We bring together Computer Science students who share the same goals and interests.",
    },
    {
      icon: "globe",
      title: "Serve the community",
      description:
        "We promote Computer Science and apply our skills to problems in society.",
    },
  ],
} satisfies { activities: CardProps[]; [key: string]: unknown };

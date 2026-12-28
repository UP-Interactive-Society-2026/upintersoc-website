import type { CardProps } from "@/components/ui/Card";

export const about = {
  introduction:
    "UP Interactive Society (UP InterSoc) is the academic organization of BS Computer Science students at UP Tacloban. Every student in the program is automatically a member. Together, we sharpen our skills, support each other, and use Computer Science to help our community.",
  // The mission and vision are official text. Do not reword them.
  mission:
    "To unite all Computer Science students and develop strong camaraderie among them by providing enriching opportunities to hone analytical and mathematical skills, and promoting collaborative initiatives that promote the field within the community.",
  vision:
    "To be the premier student institution in UP Tacloban that nurtures academic excellence, creating a network of innovators dedicated to applying Computer Science to solve societal problems.",
  values: [
    {
      icon: "lightbulb",
      title: "Excellence",
      description: "We keep improving our knowledge and skills.",
    },
    {
      icon: "handshake",
      title: "Camaraderie",
      description: "We support each other as one community.",
    },
    {
      icon: "heart",
      title: "Service",
      description: "We use what we learn to help others.",
    },
    {
      icon: "shield",
      title: "Integrity",
      description: "We are open and accountable in how we work.",
    },
  ],
} satisfies { values: CardProps[]; [key: string]: unknown };

import type { HTMLAttributes } from "react";

type ContainerProps = HTMLAttributes<HTMLElement> & {
  as?: "div" | "main" | "nav" | "section";
};

export default function Container({
  as: Tag = "div",
  className = "",
  ...props
}: ContainerProps) {
  return (
    <Tag
      className={`mx-auto w-[calc(100%-28px)] max-w-295 sm:w-[calc(100%-40px)] ${className}`}
      {...props}
    />
  );
}

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Container({
  children,
  className,
  as: Tag = "div",
  id,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "header" | "footer" | "nav" | "article";
  id?: string;
}) {
  return (
    <Tag id={id} className={cn("container-x", className)}>
      {children}
    </Tag>
  );
}

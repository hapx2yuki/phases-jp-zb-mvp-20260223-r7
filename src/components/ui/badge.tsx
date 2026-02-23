import type { HTMLAttributes } from "react";

type BadgeProps = HTMLAttributes<HTMLSpanElement> & { variant?: "default" | "secondary" };

export function Badge(props: BadgeProps) {
  const { className = "", variant = "default", ...rest } = props;
  const style = variant === "secondary" ? "bg-slate-100 text-slate-700" : "bg-slate-900 text-white";
  return <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${style} ${className}`.trim()} {...rest} />;
}

import type { HTMLAttributes } from "react";

export function Card(props: HTMLAttributes<HTMLDivElement>) {
  const { className = "", ...rest } = props;
  return <div className={`rounded-lg border border-slate-200 bg-white ${className}`.trim()} {...rest} />;
}

export function CardHeader(props: HTMLAttributes<HTMLDivElement>) {
  const { className = "", ...rest } = props;
  return <div className={`border-b border-slate-100 p-6 ${className}`.trim()} {...rest} />;
}

export function CardTitle(props: HTMLAttributes<HTMLHeadingElement>) {
  const { className = "", ...rest } = props;
  return <h1 className={`text-2xl font-bold text-slate-900 ${className}`.trim()} {...rest} />;
}

export function CardDescription(props: HTMLAttributes<HTMLParagraphElement>) {
  const { className = "", ...rest } = props;
  return <p className={`text-sm text-slate-600 ${className}`.trim()} {...rest} />;
}

export function CardContent(props: HTMLAttributes<HTMLDivElement>) {
  const { className = "", ...rest } = props;
  return <div className={`p-6 ${className}`.trim()} {...rest} />;
}

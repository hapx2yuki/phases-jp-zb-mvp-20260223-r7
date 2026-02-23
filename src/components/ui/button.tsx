import type { ButtonHTMLAttributes } from "react";

export function Button(props: ButtonHTMLAttributes<HTMLButtonElement>) {
  const { className = "", ...rest } = props;
  return <button data-native-allowed className={`rounded-md bg-slate-900 px-4 py-2 text-white ${className}`.trim()} {...rest} />;
}

import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({ className = "", children, ...props }: ButtonProps) {
  return (
    <button
      type="button"
      className={`inline-flex h-7 items-center justify-center rounded-md border border-neutral-200 bg-white px-3 text-[13px] font-normal text-neutral-600 transition-all duration-200 ease-out hover:border-neutral-300 hover:bg-neutral-50 disabled:pointer-events-none disabled:opacity-50 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

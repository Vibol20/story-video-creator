import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[14px] text-sm font-medium transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 overflow-hidden [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "gradient-bg text-white shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_8px_24px_-8px_rgba(124,58,237,0.6)] hover:brightness-110 hover:-translate-y-0.5 active:translate-y-0",
        secondary:
          "bg-card border border-border text-white hover:bg-card-hover hover:-translate-y-0.5",
        outline:
          "border border-border bg-transparent text-white hover:bg-white/5",
        ghost: "bg-transparent text-muted hover:bg-white/5 hover:text-white",
        destructive: "bg-red-600 text-white hover:bg-red-500",
        link: "text-secondary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-5",
        sm: "h-9 px-3.5 text-xs",
        lg: "h-13 px-7 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

function Button({ className, variant, size, onMouseDown, ...props }: ButtonProps) {
  const handleMouseDown = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = e.currentTarget;
    const circle = document.createElement("span");
    const d = Math.max(btn.clientWidth, btn.clientHeight);
    circle.style.width = circle.style.height = `${d}px`;
    circle.style.left = `${e.clientX - btn.getBoundingClientRect().left - d / 2}px`;
    circle.style.top = `${e.clientY - btn.getBoundingClientRect().top - d / 2}px`;
    circle.className = "absolute rounded-full bg-white/25 pointer-events-none";
    circle.style.animation = "ripple 600ms ease-out";
    btn.appendChild(circle);
    setTimeout(() => circle.remove(), 600);
    onMouseDown?.(e);
  };

  return (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      onMouseDown={handleMouseDown}
      {...props}
    />
  );
}

export { Button, buttonVariants };

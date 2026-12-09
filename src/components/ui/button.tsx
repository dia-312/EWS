import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "accent" | "danger" | "ghost";
type Size = "sm" | "md";

const variants: Record<Variant, string> = {
  primary: "bg-primary text-primary-foreground shadow-sm hover:opacity-95 hover:shadow-glow",
  // text-foreground is explicit: inside a dark band (footer, hero) the inherited text is light and would vanish on this light background
  secondary: "border border-border bg-background text-foreground hover:bg-surface",
  accent: "bg-accent text-accent-foreground shadow-sm hover:opacity-95 hover:shadow-glow",
  danger: "bg-danger text-white hover:opacity-90",
  ghost: "hover:bg-surface",
};

const sizes: Record<Size, string> = {
  sm: "px-2.5 py-1.5 text-sm",
  md: "px-4 py-2.5",
};

/** Class names shared by <Button> and links styled as buttons. */
export function buttonClass(variant: Variant = "primary", size: Size = "md") {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-[color,background-color,box-shadow,opacity,transform] active:translate-y-px",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
    "disabled:cursor-not-allowed disabled:opacity-50",
    variants[variant],
    sizes[size],
  );
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonClass(variant, size), className)}
      {...props}
    />
  );
}

import Link from "next/link";
import { cn, isInternalHref } from "@/lib/utils";

type Variant = "primary" | "secondary";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border px-6 text-small font-medium transition-[color,background-color,border-color,box-shadow,translate] duration-200 hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "border-foreground bg-foreground text-background shadow-[0_14px_30px_-16px_rgba(27,21,18,0.55)] hover:border-accent hover:bg-accent hover:text-on-accent",
  secondary:
    "border-[rgba(27,21,18,0.2)] bg-[#fffaf3] text-foreground hover:border-foreground",
};

export function buttonClasses(variant: Variant = "primary", className?: string) {
  return cn(base, variants[variant], className);
}

type ButtonProps = React.ComponentProps<"button"> & { variant?: Variant };

export function Button({
  variant = "primary",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button type={type} className={buttonClasses(variant, className)} {...props} />
  );
}

type ButtonLinkProps = Omit<React.ComponentProps<"a">, "href"> & {
  href: string;
  variant?: Variant;
};

export function ButtonLink({
  href,
  variant = "primary",
  className,
  ...props
}: ButtonLinkProps) {
  const classes = buttonClasses(variant, className);
  // Downloads and external URLs use a plain anchor; only pages use client navigation.
  if (isInternalHref(href) && props.download === undefined) {
    return <Link href={href} className={classes} {...props} />;
  }
  return <a href={href} className={classes} {...props} />;
}

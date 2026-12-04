import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

type Variant = "brand" | "light" | "outline";

const variants: Record<Variant, string> = {
  brand: "bg-brand text-ink hover:bg-white",
  light: "bg-white text-ink hover:bg-brand",
  outline: "inset-ring inset-ring-white text-white hover:bg-white hover:text-ink",
};

const base =
  "inline-flex items-center justify-center px-45 py-10 fs-ui-16 leading-[1.5] font-medium whitespace-nowrap transition-colors duration-300";

type CommonProps = { variant?: Variant; className?: string };

type ButtonAsLink = CommonProps & ComponentPropsWithoutRef<"a"> & { href: string };
type ButtonAsButton = CommonProps & ComponentPropsWithoutRef<"button"> & { href?: undefined };

export function Button(props: ButtonAsLink | ButtonAsButton) {
  const { variant = "brand", className, ...rest } = props;
  const classes = cn(base, variants[variant], className);

  if (rest.href !== undefined) {
    return <a {...(rest as ComponentPropsWithoutRef<"a">)} className={classes} />;
  }
  return (
    <button type="button" {...(rest as ComponentPropsWithoutRef<"button">)} className={classes} />
  );
}

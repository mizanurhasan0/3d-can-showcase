/** Joins class names and skips falsy values: cn("a", ok && "b") */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

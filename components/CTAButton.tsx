import Link from "next/link";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "accent" | "ghost";
  size?: "default" | "lg";
  block?: boolean;
};

export default function CTAButton({ href, children, variant = "primary", size = "default", block }: Props) {
  const cls = ["btn", `btn--${variant}`];
  if (size === "lg") cls.push("btn--lg");
  if (block) cls.push("btn--block");
  if (href.startsWith("tel:") || href.startsWith("mailto:")) {
    return <a href={href} className={cls.join(" ")}>{children}</a>;
  }
  return <Link href={href} className={cls.join(" ")}>{children}</Link>;
}

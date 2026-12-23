import Link from "next/link";
import type { ReactNode } from "react";
import { DemoTrigger } from "./DemoDialog";
import { Icon, type IconName } from "./Icon";

const styles = {
  primary: "bg-palm text-white hover:bg-palm-dark",
  outline: "border border-palm text-palm hover:bg-palm hover:text-white",
};

type Look = {
  children: ReactNode;
  variant?: keyof typeof styles;
  icon?: IconName;
  className?: string;
};

const look = (variant: keyof typeof styles, className: string) =>
  `inline-flex min-h-12 items-center justify-center gap-2 px-6 py-2.5 text-center text-base font-bold leading-tight transition-colors ${styles[variant]} ${className}`;

export function Button({ href, children, variant = "primary", icon, className = "" }: Look & { href: string }) {
  const content = (
    <>
      {icon && <Icon name={icon} className="size-5" />}
      {children}
    </>
  );
  if (href.startsWith("/")) return <Link href={href} className={look(variant, className)}>{content}</Link>;
  const external = href.startsWith("http");
  return (
    <a href={href} className={look(variant, className)} {...(external && { target: "_blank", rel: "noopener noreferrer" })}>
      {content}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}

/** Looks like Button, but opens the demo popup. */
export function DemoButton({ children, variant = "primary", icon, className = "" }: Look) {
  return (
    <DemoTrigger className={look(variant, className)}>
      {icon && <Icon name={icon} className="size-5" />}
      {children}
    </DemoTrigger>
  );
}

/** The three ways to book. All of them open the demo popup. */
export function BookingLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col justify-center gap-3 sm:flex-row ${className}`}>
      <DemoButton icon="message">Message Us to Book</DemoButton>
      <DemoButton icon="phone" variant="outline">Call</DemoButton>
      <DemoButton icon="mail" variant="outline">Email</DemoButton>
    </div>
  );
}

export function TextLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`inline-flex min-h-11 items-center font-bold text-palm underline decoration-sand decoration-2 underline-offset-[6px] transition-colors hover:decoration-palm ${className}`}>
      {children}
    </Link>
  );
}

import Link from "next/link";
import type { ReactNode } from "react";
import { contact } from "@/data/site";
import { Icon, type IconName } from "./Icon";

const styles = {
  primary: "bg-palm text-white hover:bg-palm-dark",
  outline: "border border-palm text-palm hover:bg-palm hover:text-white",
  light: "bg-background text-ink hover:bg-sand",
  outlineLight: "border border-white/70 text-white hover:bg-white hover:text-ink",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: keyof typeof styles;
  icon?: IconName;
  className?: string;
};

export function Button({ href, children, variant = "primary", icon, className = "" }: Props) {
  const cls = `inline-flex min-h-12 items-center justify-center gap-2 px-6 py-2.5 text-center text-base font-bold leading-tight transition-colors ${styles[variant]} ${className}`;
  const content = (
    <>
      {icon && <Icon name={icon} className="size-5" />}
      {children}
    </>
  );
  if (href.startsWith("/")) return <Link href={href} className={cls}>{content}</Link>;
  const external = href.startsWith("http");
  return (
    <a href={href} className={cls} {...(external && { target: "_blank", rel: "noopener noreferrer" })}>
      {content}
      {external && <span className="sr-only"> (opens Messenger in a new tab)</span>}
    </a>
  );
}

/** The three ways to book. There is no checkout on this site. */
export function BookingLinks({ dark = false, className = "" }: { dark?: boolean; className?: string }) {
  const alt = dark ? "outlineLight" : "outline";
  return (
    <div className={`flex flex-col justify-center gap-3 sm:flex-row ${className}`}>
      <Button href={contact.messenger.href} icon="message" variant={dark ? "light" : "primary"}>Message Us to Book</Button>
      <Button href={contact.phone.href} icon="phone" variant={alt}>Call</Button>
      <Button href={contact.email.href} icon="mail" variant={alt}>Email</Button>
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

"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";

import { getWhatsAppHref } from "@/lib/whatsapp";

type WhatsAppLinkProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "href" | "children"
> & {
  children: ReactNode;
  fallbackHref?: string;
};

export const WhatsAppLink = ({
  children,
  fallbackHref = "#book",
  ...rest
}: WhatsAppLinkProps): React.JSX.Element => {
  const href = getWhatsAppHref();

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    );
  }

  return (
    <a href={fallbackHref} {...rest}>
      {children}
    </a>
  );
};

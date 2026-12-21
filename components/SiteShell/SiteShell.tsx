"use client";

import { useEffect, type ReactNode } from "react";

import { useLocale } from "@/context/LocaleContext";

type SiteShellProps = {
  children: ReactNode;
};

export const SiteShell = ({ children }: SiteShellProps): React.JSX.Element => {
  const { dir, locale } = useLocale();

  useEffect(() => {
    document.documentElement.lang = locale === "UR" ? "ur" : "en";
    document.documentElement.dir = dir;
  }, [dir, locale]);

  return <>{children}</>;
};

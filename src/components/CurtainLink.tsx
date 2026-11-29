"use client";

import React from "react";
import { usePortfolio } from "./PortfolioContext";

interface CurtainLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: React.ReactNode;
}

export function CurtainLink({
  href,
  children,
  onClick,
  ...rest
}: CurtainLinkProps) {
  const { navigateWithCurtain } = usePortfolio();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (e.defaultPrevented) return;
    if (
      href.startsWith("http") ||
      href.startsWith("mailto:") ||
      rest.target === "_blank"
    ) {
      return;
    }
    e.preventDefault();
    navigateWithCurtain(href);
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}

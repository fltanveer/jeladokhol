"use client";
import { createContext, useContext, type AnchorHTMLAttributes } from "react";
type Nav = { go: (path: string) => void; href: (path: string) => string };
export const NavCtx = createContext<Nav>({ go: () => {}, href: (p) => p });
export const useNav = () => useContext(NavCtx);
export function A({ to, onClick, ...p }: { to: string } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const nav = useNav();
  return (
    <a {...p} href={nav.href(to)} onClick={(e) => {
      if (e.metaKey || e.ctrlKey) return;
      e.preventDefault(); onClick?.(e); nav.go(to);
    }} />
  );
}

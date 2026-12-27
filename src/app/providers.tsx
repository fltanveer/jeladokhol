"use client";
import { useRouter } from "next/navigation";
import { useMemo, type ReactNode } from "react";
import { NavCtx } from "@/lib/nav";
import { Shell } from "@/components/screens/Shell";
export function Providers({ children }: { children: ReactNode }) {
  const r = useRouter(); const nav = useMemo(() => ({ go: (p: string) => r.push(p), href: (p: string) => p }), [r]);
  return <NavCtx.Provider value={nav}><Shell>{children}</Shell></NavCtx.Provider>;
}

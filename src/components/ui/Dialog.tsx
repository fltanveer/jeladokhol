"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { Icon } from "./Icon";
/** মোবাইলে নিচ থেকে ওঠা শিট, ডেস্কটপে মাঝের ডায়ালগ বা ডান পাশের ড্রয়ার */
export function Dialog({ label, onClose, side, wide, children }: { label: string; onClose: () => void; side?: boolean; wide?: boolean; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null), cb = useRef(onClose); cb.current = onClose;
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    ref.current?.focus({ preventScroll: true });
    const k = (e: KeyboardEvent) => {
      const all = document.querySelectorAll(".dlg"); if (all[all.length - 1] !== ref.current) return;
      if (e.key === "Escape") cb.current();
      if (e.key === "Tab" && ref.current) {
        const f = ref.current.querySelectorAll<HTMLElement>("button:not([disabled]),a[href],input,select,textarea"); if (!f.length) return;
        const a = f[0], z = f[f.length - 1];
        if (e.shiftKey && (document.activeElement === a || document.activeElement === ref.current)) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    };
    document.addEventListener("keydown", k);
    return () => { document.removeEventListener("keydown", k); prev?.focus?.({ preventScroll: true }); };
  }, []);
  return (
    <div className={"scrim" + (side ? " drawer" : "")} onPointerDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={"dlg" + (wide ? " wide" : "")} role="dialog" aria-modal="true" aria-label={label} tabIndex={-1} ref={ref}>
        <button className="x" onClick={onClose} aria-label="বন্ধ করুন"><Icon n="close" /></button>
        {children}
      </div>
    </div>
  );
}

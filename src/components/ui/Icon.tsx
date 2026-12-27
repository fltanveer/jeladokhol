const P: Record<string, string> = {
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM20 20l-4-4", close: "M6 6l12 12M18 6 6 18", plus: "M12 5v14M5 12h14", minus: "M5 12h14",
  share: "M12 15V4M8 7.5 12 3.5l4 4M5 12v7h14v-7", out: "M9 5H5v14h14v-4M13 5h6v6M19 5l-8 8", copy: "M9 9h11v11H9zM5 15H4V4h11v1",
  check: "M5 12.5 10 17.5 19.5 7", menu: "M4 7h16M4 12h16M4 17h16", back: "M15 5l-7 7 7 7", down: "M5 9l7 7 7-7", flag: "M6 21V4M6 5h11l-2.5 4L17 13H6",
  reset: "M4 5v5h5M4.5 10A8 8 0 1 1 4 14", save: "M12 4v11M7.5 11 12 15.5 16.5 11M5 20h14", home: "M4 11 12 4l8 7M6.5 9.5V20h11V9.5", clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3.5 2",
};
export function Icon({ n, s = 20 }: { n: string; s?: number }) {
  return <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={P[n]} /></svg>;
}

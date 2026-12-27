"use client";
import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BY, DISTRICTS, LAND } from "@/data/districts";
import { useStore } from "@/lib/store";
import { img } from "@/lib/img";
import { num, bn } from "@/lib/bn";
import { Icon } from "../ui/Icon";

const VB = { x: -46, y: -34, w: 1012, h: 1320 };
/** সাদা থেকে গোলাপি: র‍্যাংক যত উপরে, রং তত গরম */
const emWidth = (t: string) => { let w = 0; for (const c of t) w += c === "্" ? -0.45 : /[ািীেৈৌো]/.test(c) ? 0.32 : /[\u0981-\u0983\u09BC\u09C1-\u09C4]/.test(c) ? 0 : 0.62; return Math.max(1.9, w); };
export const HEAT = ["#D8F5DC", "#A5E8A9", "#FFE36B", "#FFB03A", "#FF7A3D", "#F0246E"];
export const heat = (rank: number) => HEAT[rank <= 3 ? 5 : rank <= 8 ? 4 : rank <= 16 ? 3 : rank <= 28 ? 2 : rank <= 46 ? 1 : 0];

const Img = ({ id, x, y, s, c }: { id: string; x: number; y: number; s: number; c?: string }) => <image href={img("st_" + id)} x={x - s / 2} y={y - s / 2} width={s} height={s} className={c} />;

const Land = memo(() => (
  <g aria-hidden>
    <path d={LAND} className="foam f2" /><path d={LAND} className="foam" />
    <path d={LAND} transform="translate(0 22)" fill="#053B30" stroke="#053B30" strokeWidth="5" />
    <path d={LAND} transform="translate(0 15)" fill="#0B6B4F" stroke="#0B6B4F" strokeWidth="5" />
    <path d={LAND} transform="translate(0 7)" fill="#0E8A62" stroke="#0E8A62" strokeWidth="5" />
    <path d={LAND} fill="#06281F" stroke="#06281F" strokeWidth="6" strokeLinejoin="round" />
  </g>
));
Land.displayName = "Land";

export function BangladeshMap() {
  const { rows, rank, now, open, openDistrict, home, particles } = useStore();
  const [t, setT] = useState({ k: 1, x: 0, y: 0 });
  const [hover, setHover] = useState<{ slug: string; x: number; y: number } | null>(null);
  const [ppu, setPpu] = useState(0.5), [wide, setWide] = useState(false);
  const svg = useRef<SVGSVGElement>(null), box = useRef<HTMLDivElement>(null);
  const ptr = useRef(new Map<number, { x: number; y: number }>()), moved = useRef(0);

  const clamp = (k: number, x: number, y: number) => {
    k = Math.min(5, Math.max(1, k));
    return { k, x: Math.min(0, Math.max(VB.w * (1 - k), x)), y: Math.min(0, Math.max(VB.h * (1 - k), y)) };
  };
  const toSvg = (cx: number, cy: number) => {
    const m = svg.current!.getScreenCTM()!; const p = new DOMPoint(cx, cy).matrixTransform(m.inverse());
    return { x: p.x - VB.x, y: p.y - VB.y };
  };
  const zoomAt = useCallback((f: number, cx?: number, cy?: number) => {
    const r = svg.current!.getBoundingClientRect(); const p = toSvg(cx ?? r.left + r.width / 2, cy ?? r.top + r.height / 2);
    setT((o) => { const k = Math.min(5, Math.max(1, o.k * f)), q = k / o.k; return clamp(k, p.x - (p.x - o.x) * q, p.y - (p.y - o.y) * q); });
  }, []);
  useEffect(() => {
    const ro = new ResizeObserver(() => { const r = svg.current!.getBoundingClientRect(); setPpu(Math.min(r.width / VB.w, r.height / VB.h)); setWide(innerWidth >= 1024); });
    ro.observe(box.current!); return () => ro.disconnect();
  }, []);
  useEffect(() => {
    const el = box.current!;
    const w = (e: WheelEvent) => { if (!e.ctrlKey && innerWidth < 1024) return; e.preventDefault(); zoomAt(Math.exp(-e.deltaY * 0.0016), e.clientX, e.clientY); };
    el.addEventListener("wheel", w, { passive: false });
    return () => el.removeEventListener("wheel", w);
  }, [zoomAt]);

  const down = (e: React.PointerEvent) => { ptr.current.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (ptr.current.size === 1) moved.current = 0; };
  const move = (e: React.PointerEvent) => {
    const o = ptr.current.get(e.pointerId);
    if (!o) return;
    const pts = [...ptr.current.values()];
    const scale = svg.current!.getScreenCTM()!.a;
    const dx = e.clientX - o.x, dy = e.clientY - o.y;
    moved.current += Math.abs(dx) + Math.abs(dy);
    if (pts.length === 2) {
      const other = [...ptr.current.entries()].find(([id]) => id !== e.pointerId)![1];
      const d0 = Math.hypot(o.x - other.x, o.y - other.y), d1 = Math.hypot(e.clientX - other.x, e.clientY - other.y);
      if (d0 > 5) zoomAt(d1 / d0, (e.clientX + other.x) / 2, (e.clientY + other.y) / 2);
      setT((s) => clamp(s.k, s.x + dx / 2 / scale, s.y + dy / 2 / scale));
    } else if (t.k > 1) setT((s) => clamp(s.k, s.x + dx / scale, s.y + dy / scale));
    ptr.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
  };
  const up = (e: React.PointerEvent) => ptr.current.delete(e.pointerId);
  const tap = (slug: string) => { if (moved.current < 10) { setHover(null); openDistrict(slug); } };

  const order = useMemo(() => [...DISTRICTS].sort((a, b) => (a.slug === open ? 1 : 0) - (b.slug === open ? 1 : 0)), [open]);
  const h = hover && BY[hover.slug], hr = hover && rows[hover.slug];
  const z = 1 / Math.sqrt(t.k);

  return (
    <div className={"map" + (t.k > 1 ? " in" : "")} ref={box}>
      <svg ref={svg} viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`} preserveAspectRatio={wide ? "xMaxYMid meet" : "xMidYMid meet"} style={{ touchAction: t.k > 1 ? "none" : "pan-y" }}
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onPointerLeave={(e) => { up(e); setHover(null); }}
        role="group" aria-label="বাংলাদেশের ৬৪ জেলার ম্যাপ">
        <g transform={`translate(${t.x + VB.x * (1 - t.k)} ${t.y + VB.y * (1 - t.k)}) scale(${t.k})`}>
          <Land />
          {order.map((d) => (
            <path key={d.slug} d={d.d} data-district-slug={d.slug} fill={heat(rank[d.slug])}
              className={"dist" + (d.slug === open ? " on" : "") + (rank[d.slug] === 1 ? " top" : "")}
              onClick={() => tap(d.slug)}
              onPointerMove={(e) => { if (e.pointerType === "mouse" && !ptr.current.size) { const r = box.current!.getBoundingClientRect(); setHover({ slug: d.slug, x: e.clientX - r.left, y: e.clientY - r.top }); } }} />
          ))}
          <path d={BY[Object.keys(rank).find((s) => rank[s] === 1)!].d} className="ring gold" />
          {home && <path d={BY[home].d} className="ring home" />}
          <g className="labels" aria-hidden>
            {DISTRICTS.map((d) => {
              const fs = Math.min(27 * z, Math.max((d.r * 2.3) / emWidth(d.bn), 0));
              const hasIcon = (rows[d.slug].attack?.until ?? 0) > now || (rows[d.slug].shield ?? 0) > now || rank[d.slug] === 1;
              if (fs * t.k * ppu < 9.5) return null;
              return <text key={d.slug} x={d.cx} y={d.cy + fs * 0.32 + (hasIcon ? 17 * z : 0)} fontSize={fs} className={rank[d.slug] <= 8 ? "hot" : ""}>{d.bn}</text>;
            })}
          </g>
          <g pointerEvents="none">
            {now > 0 && DISTRICTS.map((d) => {
              const r = rows[d.slug];
              return (
                <g key={d.slug}>
                  {rank[d.slug] === 1 && <Img id="crown" x={d.cx} y={d.cy - 26 * z} s={62 * z} />}
                  {(r.shield ?? 0) > now && <><circle cx={d.cx} cy={d.cy} r={d.r * 1.15} className="halo" /><Img id="shield" x={d.cx} y={d.cy - 20 * z} s={54 * z} /></>}
                  {(r.attack?.until ?? 0) > now && <Img id={r.attack!.sticker} x={d.cx} y={d.cy - 28 * z} s={66 * z} c="wave" />}
                </g>
              );
            })}
            {particles.map((p) => { const d = BY[p.slug]; return (
              <g key={p.id} transform={`translate(${d.cx + p.dx * z} ${d.cy})`}><g className="float" style={{ animationDelay: p.delay + "ms" }}><Img id={p.sticker} x={0} y={0} s={74 * z} /></g></g>
            ); })}
          </g>
        </g>
      </svg>
      <div className="zoom">
        <button onClick={() => zoomAt(1.6)} aria-label="বড় করুন"><Icon n="plus" /></button>
        <button onClick={() => zoomAt(1 / 1.6)} aria-label="ছোট করুন" disabled={t.k === 1}><Icon n="minus" /></button>
        {t.k > 1 && <button onClick={() => setT({ k: 1, x: 0, y: 0 })} aria-label="পুরো ম্যাপ দেখুন"><Icon n="reset" /></button>}
      </div>
      {h && hr && (
        <div className="tip" style={{ left: hover!.x, top: hover!.y }}>
          <b>{h.bn}</b><span>#{bn(rank[h.slug])}, {num(hr.score)} পয়েন্ট</span>
          {hr.captain && <span>ক্যাপ্টেন: {hr.captain.name}</span>}
          {(hr.attack?.until ?? 0) > now && <span className="bad">{BY[hr.attack!.from].bn} পতাকা গেড়েছে</span>}
          {(hr.shield ?? 0) > now && <span className="ok">ঢাল চালু আছে</span>}
        </div>
      )}
    </div>
  );
}

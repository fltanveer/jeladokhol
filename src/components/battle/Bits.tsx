"use client";
import { useEffect, useRef, useState } from "react";
import { BY, searchDistricts } from "@/data/districts";
import { THEME } from "@/data/weekly-themes";
import { useStore, type Log } from "@/lib/store";
import { bn, isFinal, mmss, num, pad, powerEnds, seasonEnds } from "@/lib/bn";
import { A } from "@/lib/nav";
import { Icon } from "../ui/Icon";
import { Stk } from "../ui/Stk";
import { heat } from "../map/BangladeshMap";

export function Countdown() {
  const { now } = useStore();
  const s = now ? Math.floor((seasonEnds(now) - now) / 1000) : 0;
  const p: [number, string][] = [[Math.floor(s / 86400), "দিন"], [Math.floor(s / 3600) % 24, "ঘণ্টা"], [Math.floor(s / 60) % 60, "মিনিট"], [s % 60, "সেকেন্ড"]];
  return <span className="count" aria-label="সিজন শেষ হতে বাকি">{p.map(([v, l], i) => <span key={l} className={i === 3 ? "sec" : ""}><b>{now ? pad(v) : "––"}</b>{l}</span>)}</span>;
}
export function Logo() {
  return <A to="/" className="logo" aria-label="জেলা দখল, প্রথম পাতা"><Stk id="flag" s={38} /><span>জেলা দখল</span></A>;
}
export function Header() {
  const { setModal } = useStore();
  return (
    <header className="top">
      <div className="bar">
        <Logo />
        <span className="pill"><Stk id={THEME.icon} s={26} />সপ্তাহ {bn(THEME.week)}: {THEME.short}</span>
        <Countdown />
        <nav>
          <A to="/hall-of-fame"><Stk id="trophy" s={28} />হল অব ফেম</A>
          <button onClick={() => setModal({ kind: "sponsor" })}><Stk id="megaphone" s={28} />বিজ্ঞাপন দিন</button>
        </nav>
        <button className="burger" onClick={() => setModal({ kind: "menu" })} aria-label="মেনু"><Icon n="menu" s={24} /></button>
      </div>
      <div className="frill" aria-hidden />
    </header>
  );
}
export function PowerHourBanner() {
  const { now, power } = useStore();
  if (!power) return null;
  return (
    <div className="power" role="status"><Stk id="bolt" s={34} />
      <b>{isFinal(now) ? "সাপ্তাহিক ফাইনাল চলছে!" : "পাওয়ার আওয়ার চলছে!"}</b><span>সব ভোট ও বুস্টে ২× পয়েন্ট</span><i>{mmss(powerEnds(now) - now)}</i>
    </div>
  );
}
const say = (l: Log) => {
  const d = BY[l.slug].bn;
  if (l.type === "attack") return <><b>{l.name}</b> ({BY[l.from!].bn}) পতাকা গাড়ল <b>{d}</b> জেলায়</>;
  if (l.type === "shield") return <><b>{l.name}</b> ঢাল তুলল <b>{d}</b> জেলায়</>;
  if (l.type === "captain") return <><b>{l.name}</b> এখন <b>{d}</b> জেলার ক্যাপ্টেন</>;
  return <><b>{l.name}</b> <b>{d}</b> জেলায় দিল <b className="pt">+{bn(l.pts)}</b></>;
};
export function LiveWarTicker() {
  const { logs, openDistrict } = useStore();
  const l = logs[0];
  return (
    <button className="ticker" onClick={() => openDistrict(l.slug)}>
      <span className="live">লাইভ</span>
      <span className="tk" key={l.id} aria-live="polite"><Stk id={l.sticker} s={34} /><span>{say(l)}</span></span>
    </button>
  );
}
export function DistrictSearch({ onPick, id = "search", label = "নিজের জেলা খুঁজুন, যেমন কুমিল্লা বা Barishal" }: { onPick: (s: string) => void; id?: string; label?: string }) {
  const { rank } = useStore();
  const [q, setQ] = useState(""), [i, setI] = useState(0), [f, setF] = useState(false);
  const res = searchDistricts(q);
  const pick = (s?: string) => { if (!s) return; setQ(""); setF(false); onPick(s); };
  return (
    <div className="search">
      <Icon n="search" />
      <input id={id} value={q} placeholder={label} aria-label={label} autoComplete="off" role="combobox" aria-expanded={f && !!q} aria-controls={id + "-l"}
        onFocus={() => setF(true)} onBlur={() => setTimeout(() => setF(false), 150)} onChange={(e) => { setQ(e.target.value); setI(0); setF(true); }}
        onKeyDown={(e) => { if (e.key === "ArrowDown") { e.preventDefault(); setI((x) => Math.min(res.length - 1, x + 1)); } if (e.key === "ArrowUp") { e.preventDefault(); setI((x) => Math.max(0, x - 1)); } if (e.key === "Enter") pick(res[i]?.slug); }} />
      {f && q && <ul id={id + "-l"} role="listbox">
        {res.map((d, k) => <li key={d.slug} role="option" aria-selected={k === i} onPointerDown={(e) => { e.preventDefault(); pick(d.slug); }}><b>{d.bn}</b><span>{d.en}</span><em>#{bn(rank[d.slug])}</em></li>)}
        {!res.length && <li className="none">এই নামে জেলা নেই। বাংলা বা ইংরেজি বানান বদলে দেখুন।</li>}
      </ul>}
    </div>
  );
}
export function Shape({ slug, s = 44, fill }: { slug: string; s?: number; fill?: string }) {
  const ref = useRef<SVGPathElement>(null);
  const d = BY[slug]; const n = d.d.match(/-?[\d.]+/g)!.map(Number);
  let a = 1e9, b = 1e9, c = -1e9, e = -1e9;
  for (let i = 0; i < n.length; i += 2) { a = Math.min(a, n[i]); c = Math.max(c, n[i]); b = Math.min(b, n[i + 1]); e = Math.max(e, n[i + 1]); }
  const m = Math.max(c - a, e - b), w = m * 0.05;
  return (
    <svg className="shape" width={s} height={s} viewBox={`${(a + c) / 2 - m / 2 - w} ${(b + e) / 2 - m / 2 - w} ${m + 2 * w} ${m + 3.4 * w}`} aria-hidden>
      <path d={d.d} transform={`translate(0 ${w * 1.4})`} fill="#06281F" stroke="#06281F" strokeWidth={w} strokeLinejoin="round" />
      <path ref={ref} d={d.d} fill={fill} stroke="#06281F" strokeWidth={w} strokeLinejoin="round" />
    </svg>
  );
}
export function Leaderboard() {
  const { ranked, rows, rank, home, now, openDistrict } = useStore();
  const [all, setAll] = useState(false), [wide, setWide] = useState(false);
  useEffect(() => { const m = matchMedia("(min-width:1024px)"); const f = () => setWide(m.matches); f(); m.addEventListener("change", f); return () => m.removeEventListener("change", f); }, []);
  const list = all || wide ? ranked : ranked.slice(0, 5), top = ranked[0].score;
  const mine = home && !all && !wide && rank[home] > 5 ? ranked[rank[home] - 1] : null;
  const row = (r: { slug: string; score: number }) => {
    const d = BY[r.slug], x = rows[r.slug], k = rank[r.slug];
    return (
      <li key={r.slug} className={(k <= 3 ? "t" + k : "") + (r.slug === home ? " mine" : "")}>
        <button onClick={() => openDistrict(r.slug)}>
          <span className="rk">{bn(k)}</span><Shape slug={r.slug} s={k <= 3 ? 48 : 38} fill={heat(k)} />
          <span className="nm"><b>{d.bn}          {(x.attack?.until ?? 0) > now && now > 0 && <Stk id={x.attack!.sticker} s={26} alt="অ্যাটাক চলছে" />}{(x.shield ?? 0) > now && now > 0 && <Stk id="shield" s={26} alt="ঢাল চালু" />}</b>{x.captain ? <small><Stk id="crown" s={18} />{x.captain.name}</small> : k > 3 && r.slug === home ? <small>আমার জেলা</small> : null}<i style={{ width: Math.max(3, (r.score / top) * 100) + "%", background: heat(k) }} /></span>
          <span className="sc" key={r.score}>{num(r.score)}</span>
        </button>
      </li>
    );
  };
  return (
    <section className="board" aria-label="লিডারবোর্ড">
      <ol>{list.map(row)}{mine && row(mine)}</ol>
      {!wide && <button className="btn white full" onClick={() => setAll(!all)}>{all ? "শুধু সেরা ৫ দেখুন" : "সব ৬৪ জেলা দেখুন"}</button>}
    </section>
  );
}

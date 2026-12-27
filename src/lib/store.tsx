"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { DISTRICTS, BY } from "@/data/districts";
import { STICKERS } from "@/data/stickers";
import { ACTIONS, type Action } from "./config";
import { isPowerHour } from "./bn";

export type Captain = { name: string; tagline: string; url?: string; bid: number };
export type Attack = { from: string; sticker: string; line: string; by: string; until: number };
export type Row = { score: number; captain?: Captain; attack?: Attack; shield?: number };
export type Log = { id: number; type: Action; slug: string; from?: string; name: string; slogan: string; pts: number; sticker: string; at: number; reported?: boolean };
export type Particle = { id: number; slug: string; sticker: string; dx: number; delay: number };
export type ShareKind = "sos" | "attack" | "captain" | "champion";
export type Modal =
  | { kind: "pay"; action: Action; slug: string }
  | { kind: "share"; card: ShareKind; slug: string; log?: Log; top?: { slug: string; score: number }[]; title?: string }
  | { kind: "sponsor" } | { kind: "menu" } | null;

const HOT: Record<string, number> = { cumilla: 1465, barishal: 1420, noakhali: 1405, bogura: 1310, chattogram: 1268, dhaka: 1190, sylhet: 1174, natore: 1015, tangail: 960, khulna: 912, mymensingh: 875, rajshahi: 840, moulvibazar: 798, satkhira: 702, chandpur: 688 };
const seedRows = (): Record<string, Row> => {
  let s = 11; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const rows: Record<string, Row> = {};
  DISTRICTS.forEach((d) => { rows[d.slug] = { score: HOT[d.slug] ?? 60 + Math.floor(rnd() * rnd() * 590) }; });
  rows.cumilla.captain = { name: "রসের হাঁড়ি", tagline: "খাঁটি দুধের রসমালাই, অর্ডার দিলেই হাজির", url: "https://facebook.com/", bid: 60 };
  rows.barishal.captain = { name: "লঞ্চঘাট ক্যাফে", tagline: "ইলিশ ভাজা আর নদীর বাতাস", url: "https://facebook.com/", bid: 50 };
  rows.bogura.captain = { name: "দই বাড়ি", tagline: "সরার দই, সারা দেশে ডেলিভারি", url: "https://facebook.com/", bid: 50 };
  rows.sylhet.captain = { name: "রাফি", tagline: "সিলেট মানেই চা, আর চা মানেই সিলেট", bid: 50 };
  return rows;
};
const seedLogs: Omit<Log, "at">[] = [
  { id: 1, type: "attack", slug: "chattogram", from: "noakhali", name: "সুমন", slogan: "মেজবানে দাওয়াত না দিলে পতাকা নামবে না!", pts: 10, sticker: "flag" },
  { id: 2, type: "captain", slug: "barishal", name: "লঞ্চঘাট ক্যাফে", slogan: "ইলিশ ভাজা আর নদীর বাতাস", pts: 60, sticker: "crown" },
  { id: 3, type: "boost", slug: "cumilla", name: "মিতু", slogan: "রসমালাই ছাড়া জীবন বৃথা", pts: 20, sticker: "roshmalai" },
  { id: 4, type: "shield", slug: "bogura", name: "নাহিদ", slogan: "দইয়ের হাঁড়ি পাহারায় আছি", pts: 25, sticker: "shield" },
  { id: 5, type: "attack", slug: "dhaka", from: "barishal", name: "রুবেল", slogan: "জ্যামে বসে বসে হেরে যাও", pts: 10, sticker: "roadblock" },
];
const LINES: [string, string][] = [["আরিফ", "আমাদের জেলাই সেরা!"], ["তানিয়া", "একবার খেয়ে দেখেন, তারপর কথা"], ["ফাহিম", "বন্ধুরা সবাই ভোট দাও"], ["জুঁই", "আজকে এক নম্বর হবই"], ["সাকিব", "স্বাদের লড়াইয়ে ছাড় নাই"], ["নুসরাত", "দাদির রান্নার কসম!"]];

type Store = ReturnType<typeof useStoreValue>;
const Ctx = createContext<Store>(null as any);
export const useStore = () => useContext(Ctx);

const save = (k: string, v: string) => { try { localStorage.setItem("jd_" + k, v); } catch {} };
const load = (k: string) => { try { return localStorage.getItem("jd_" + k); } catch { return null; } };
const today = () => new Date(Date.now() + 6 * 3600e3).toISOString().slice(0, 10);

function useStoreValue() {
  const [rows, setRows] = useState(seedRows);
  const [logs, setLogs] = useState<Log[]>(() => seedLogs.map((l) => ({ ...l, at: 0 })));
  const [home, setHomeS] = useState<string | null>(null);
  const [voted, setVoted] = useState<string | null>(null);
  const [quizDone, setQuizDone] = useState<string | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const [tab, setTab] = useState<"war" | "info">("war");
  const [modal, setModal] = useState<Modal>(null);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [now, setNow] = useState(0);
  const pid = useRef(100);

  useEffect(() => {
    const t0 = Date.now(), min = 60000;
    setNow(t0);
    setLogs((ls) => ls.map((l, i) => ({ ...l, at: t0 - (i * 3 + 1) * min })));
    setRows((r) => ({
      ...r,
      chattogram: { ...r.chattogram, attack: { from: "noakhali", sticker: "flag", line: seedLogs[0].slogan, by: "সুমন", until: t0 + 8.2 * min } },
      dhaka: { ...r.dhaka, attack: { from: "barishal", sticker: "roadblock", line: seedLogs[4].slogan, by: "রুবেল", until: t0 + 3.6 * min } },
      bogura: { ...r.bogura, shield: t0 + 12.6 * min },
    }));
    const h = load("home"); if (h && BY[h]) setHomeS(h);
    if (load("vote")?.startsWith(today())) setVoted(load("vote")!.slice(11));
    if (load("quiz") === today()) setQuizDone(today());
    const iv = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(iv);
  }, []);

  const burst = useCallback((slug: string, sticker: string, n = 1) => {
    const add = Array.from({ length: n }, (_, i) => ({ id: pid.current++, slug, sticker, dx: n > 1 ? (i - (n - 1) / 2) * 17 : (pid.current % 5) * 6 - 12, delay: i * 90 }));
    setParticles((p) => [...p, ...add].slice(-18));
    const ids = new Set(add.map((a) => a.id));
    setTimeout(() => setParticles((p) => p.filter((x) => !ids.has(x.id))), 1500 + n * 90);
  }, []);
  const addScore = (slug: string, n: number) => setRows((r) => ({ ...r, [slug]: { ...r[slug], score: r[slug].score + n } }));
  const say = useCallback((t: string) => setToast(t), []);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 2600); return () => clearTimeout(t); }, [toast]);

  const apply = useCallback((a: { type: Action; slug: string; from?: string; name: string; slogan: string; sticker: string; url?: string; bid?: number }) => {
    const t = Date.now(), pts = ACTIONS[a.type].pts * (isPowerHour(t) ? 2 : 1);
    setRows((r) => {
      const n = { ...r }, cur = { ...n[a.slug] };
      if (a.type === "attack") {
        if (!(cur.shield && cur.shield > t)) cur.attack = { from: a.from || "dhaka", sticker: a.sticker, line: a.slogan, by: a.name, until: t + 15 * 60000 };
        n[a.slug] = cur;
        if (a.from) n[a.from] = { ...n[a.from], score: n[a.from].score + pts };
        return n;
      }
      cur.score += pts;
      if (a.type === "shield") { cur.attack = undefined; cur.shield = t + 15 * 60000; }
      if (a.type === "captain") cur.captain = { name: a.name, tagline: a.slogan, url: a.url, bid: a.bid ?? 50 };
      n[a.slug] = cur;
      return n;
    });
    const log: Log = { id: pid.current++, type: a.type, slug: a.slug, from: a.from, name: a.name, slogan: a.slogan, pts, sticker: a.sticker, at: t };
    setLogs((l) => [log, ...l].slice(0, 40));
    burst(a.slug, a.sticker, 6);
    return log;
  }, [burst]);

  // নমুনা যুদ্ধ: আসল সাইটে এই অংশের জায়গায় /api/map-state এর ৬ সেকেন্ডের পোল বসবে
  useEffect(() => {
    let k = 0;
    const hot = Object.keys(HOT);
    const iv = setInterval(() => {
      if (document.hidden) return;
      k++;
      const slug = Math.random() < 0.7 ? hot[Math.floor(Math.random() * hot.length)] : DISTRICTS[Math.floor(Math.random() * 64)].slug;
      const free = STICKERS.filter((s) => s.free);
      if (k % 4) { burst(slug, free[k % free.length].id, 1); addScore(slug, isPowerHour(Date.now()) ? 2 : 1); return; }
      const [name, slogan] = LINES[(k / 4) % LINES.length];
      if (k % 12 === 0) {
        const from = hot[(k / 4) % hot.length];
        if (from !== slug) apply({ type: "attack", slug, from, name, slogan: "আজ থেকে এই এলাকা আমাদের!", sticker: ["egg", "clown", "heartbreak", "flag"][(k / 12) % 4] });
      } else apply({ type: "boost", slug, name, slogan, sticker: free[(k / 4) % free.length].id });
    }, 3200);
    return () => clearInterval(iv);
  }, [apply, burst]);

  const ranked = useMemo(() => DISTRICTS.map((d) => ({ slug: d.slug, score: rows[d.slug].score })).sort((a, b) => b.score - a.score), [rows]);
  const rank = useMemo(() => Object.fromEntries(ranked.map((r, i) => [r.slug, i + 1])) as Record<string, number>, [ranked]);

  const setHome = (s: string) => { setHomeS(s); save("home", s); };
  const vote = (slug: string) => {
    if (voted) return;
    const p = isPowerHour(Date.now()) ? 2 : 1;
    addScore(slug, p); setVoted(slug); save("vote", today() + ":" + slug); burst(slug, "fire", 3);
    say(`${BY[slug].bn} পেল +${"০১২"[p]} পয়েন্ট`);
  };
  const quizWin = (slug: string) => { const p = isPowerHour(Date.now()) ? 4 : 2; addScore(slug, p); burst(slug, "crown", 3); };
  const quizUsed = () => { setQuizDone(today()); save("quiz", today()); };
  const openDistrict = (slug: string, t: "war" | "info" = "war") => { setTab(t); setOpen(slug); };
  const report = (id: number) => { setLogs((l) => l.map((x) => (x.id === id ? { ...x, reported: true } : x))); say("রিপোর্ট পেয়েছি, ধন্যবাদ"); };

  return { rows, logs, ranked, rank, home, setHome, voted, vote, quizDone, quizWin, quizUsed, open, setOpen, openDistrict, tab, setTab, modal, setModal, particles, burst, toast, say, now, power: isPowerHour(now), apply, report };
}
export function StoreProvider({ children }: { children: ReactNode }) {
  return <Ctx.Provider value={useStoreValue()}>{children}</Ctx.Provider>;
}

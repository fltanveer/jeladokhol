"use client";
import { useState } from "react";
import { BY } from "@/data/districts";
import { THEMES } from "@/data/weekly-themes";
import { ACTIONS, type Action } from "@/lib/config";
import { bn, dateBn } from "@/lib/bn";
import { useStore } from "@/lib/store";
import { Countdown, Logo } from "../battle/Bits";
import { Icon } from "../ui/Icon";
import { Stk } from "../ui/Stk";
type Pay = { id: string; a: Action; slug: string; from?: string; name: string; line: string; trx: string; last: string; url?: string; m: number };
const Q: Pay[] = [
  { id: "JJ-4821", a: "captain", slug: "cumilla", name: "মিষ্টি মহল", line: "আসল রসমালাইয়ের ঠিকানা", trx: "BGH7K92M1X", last: "4821", url: "https://facebook.com/", m: 2 },
  { id: "JJ-4822", a: "attack", slug: "sylhet", from: "moulvibazar", name: "শুভ", line: "চায়ের রাজধানী কিন্তু আমরাই!", trx: "BGH7K95Q2R", last: "0913", m: 5 },
  { id: "JJ-4823", a: "boost", slug: "bogura", name: "লিমা", line: "দই ছাড়া বিয়ে হয় না", trx: "BGH7KA1Z8T", last: "7750", m: 9 },
  { id: "JJ-4824", a: "shield", slug: "dhaka", name: "জামি", line: "", trx: "BGH7KB4N6W", last: "3308", m: 14 },
];
export function Admin() {
  const { apply, say, now } = useStore();
  const [pin, setPin] = useState(""), [ok, setOk] = useState(false), [tab, setTab] = useState(0), [q, setQ] = useState(Q), [th, setTh] = useState(1);
  const [mod, setMod] = useState([{ id: 1, n: "অজানা", t: "আপত্তিকর লেখা, ৩ জন রিপোর্ট করেছেন", s: "dhaka", h: true }, { id: 2, n: "টিটু", t: "তোমাদের জেলায় কারেন্টই থাকে না", s: "rangpur", h: false }]);
  const [sp, setSp] = useState(["পিঠা ঘর", "গ্রামীণ গামছা"]), [nb, setNb] = useState("");
  if (!ok) return <main className="gate"><form onSubmit={(e) => { e.preventDefault(); if (pin.length >= 4) setOk(true); }}><Stk id="shield" s={120} /><h1>অ্যাডমিন</h1><label>পিন<input id="a-pin" type="password" inputMode="numeric" autoComplete="off" value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 6))} /></label><button className="btn green big full" disabled={pin.length < 4}>ঢুকুন</button><p>ডেমোতে যেকোনো ৪ সংখ্যা দিলেই খুলবে।</p></form></main>;
  const act = (p: Pay, yes: boolean) => { setQ((x) => x.filter((y) => y.id !== p.id)); if (yes) apply({ type: p.a, slug: p.slug, from: p.from, name: p.name, slogan: p.line, sticker: p.a === "attack" ? "flag" : p.a === "boost" ? "roshmalai" : ACTIONS[p.a].icon, url: p.url }); say(yes ? `${p.id} অ্যাপ্রুভ হয়েছে` : `${p.id} বাতিল হয়েছে`); };
  const DAY = 86400e3;
  return <><header className="top"><div className="bar"><Logo /><Countdown /></div><div className="frill" aria-hidden /></header><main className="page admin">
    <div className="tabs four" role="tablist">{[["পেমেন্ট", "coin", q.length], ["স্পন্সর", "megaphone", 0], ["সিজন", "trophy", 0], ["রিপোর্ট", "roadblock", mod.length]].map(([l, i, n], k) => <button key={l} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}><Stk id={i as string} s={32} />{l}{!!n && <em>{bn(n)}</em>}</button>)}</div>
    {tab === 0 && <><h1>{q.length ? `${bn(q.length)}টা পেমেন্ট মেলানো বাকি` : "সব পেমেন্ট মেলানো শেষ"}</h1><ul className="payq">{q.map((p) => <li key={p.id}><header className={p.a}><Stk id={ACTIONS[p.a].icon} s={48} /><p><b>{ACTIONS[p.a].bn}</b>{BY[p.slug].bn}{p.from && `, ${BY[p.from].bn} থেকে`}</p><strong>৳{bn(ACTIONS[p.a].price)}</strong></header><dl><div><dt>TrxID</dt><dd>{p.trx}</dd></div><div><dt>শেষ ৪</dt><dd>{p.last}</dd></div><div><dt>সময়</dt><dd>{bn(p.m)} মি. আগে</dd></div></dl><p><b>{p.name}</b>{p.line && <> “{p.line}”</>}</p><div className="free"><button className="btn green big" onClick={() => act(p, true)}><Icon n="check" />অ্যাপ্রুভ</button><button className="btn white big" onClick={() => act(p, false)}><Icon n="close" />বাতিল</button></div></li>)}</ul></>}
    {tab === 1 && <><h1>স্পন্সরের লাইন</h1><ol className="queue"><li className="now"><b>চলছে</b><span>ঘাটের হাট</span><em>আর ১ দিন</em></li>{sp.map((s, i) => <li key={s + i}><b>{bn(i + 1)}</b><span>{s}</span><em>{dateBn(now + (1 + i * 3) * DAY)} থেকে {dateBn(now + (3 + i * 3) * DAY)}</em></li>)}</ol><form className="add" onSubmit={(e) => { e.preventDefault(); if (nb.trim()) { setSp([...sp, nb.trim()]); setNb(""); say("লাইনে যোগ হয়েছে"); } }}><label>নতুন ব্র্যান্ড, শুরু হবে {dateBn(now + (1 + sp.length * 3) * DAY)}<input id="a-br" value={nb} maxLength={40} onChange={(e) => setNb(e.target.value)} placeholder="ব্র্যান্ডের নাম" /></label><button className="btn pink big" disabled={!nb.trim()}>লাইনে যোগ করুন</button></form></>}
    {tab === 2 && <><h1>শুক্রবার রাত ১০টায় কোন থিম শুরু হবে?</h1><div className="next pickt" role="radiogroup">{THEMES.slice(1).map((t, i) => <button key={t.week} role="radio" aria-checked={th === i + 1} onClick={() => { setTh(i + 1); say("পরের থিম ঠিক হয়েছে"); }}><Stk id={t.icon} s={100} /><b>{t.title}</b></button>)}</div></>}
    {tab === 3 && <><h1>রিপোর্ট হওয়া লেখা</h1><ul className="logs big">{mod.map((m) => <li key={m.id}><Stk id="heartbreak" s={48} /><p><b>{m.n}</b> <small>{BY[m.s].bn}{m.h && ", নিজে থেকে লুকানো"}</small><span>{m.t}</span></p><button className="btn white" onClick={() => { setMod(mod.filter((x) => x !== m)); say("আবার দেখানো হচ্ছে"); }}>ফেরান</button><button className="btn pink" onClick={() => { setMod(mod.filter((x) => x !== m)); say("মুছে ফেলা হয়েছে"); }}>মুছুন</button></li>)}{!mod.length && <li><p>দেখার মতো কিছু বাকি নেই।</p></li>}</ul></>}
  </main></>;
}

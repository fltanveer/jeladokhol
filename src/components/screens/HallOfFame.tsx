"use client";
import { BY } from "@/data/districts";
import { THEMES } from "@/data/weekly-themes";
import { A } from "@/lib/nav";
import { bn, num } from "@/lib/bn";
import { img } from "@/lib/img";
import { useStore } from "@/lib/store";
import { Header, Shape } from "../battle/Bits";
import { Stk } from "../ui/Stk";
const PAST = [
  { t: "সেরা শীতের পিঠার জেলা", icon: "roshmalai", win: ["tangail", "jamalpur", "faridpur"], sc: [4820, 4655, 3910], cap: "পিঠা ঘর" },
  { t: "সবচেয়ে আড্ডাবাজ জেলা", icon: "cha", win: ["sylhet", "dhaka", "khulna"], sc: [3975, 3940, 3102], cap: "রাফি" },
  { t: "নদীর রাজা কোন জেলা", icon: "launch", win: ["barishal", "chandpur", "bhola"], sc: [3610, 3288, 2540], cap: "লঞ্চঘাট ক্যাফে" },
];
export function HallOfFame() {
  const { setModal } = useStore(); const p = PAST[0], ord = [1, 0, 2];
  return <><Header /><main className="page hof">
    <section className="podium"><h1>হল অব ফেম</h1><p>প্রতি শুক্রবার রাত ১০টায় একটা জেলা ইতিহাসে নাম লেখায়।</p><button className="btn white" onClick={() => setModal({ kind: "share", card: "champion", title: p.t, slug: p.win[0], top: p.win.map((slug, i) => ({ slug, score: p.sc[i] })) })}>চ্যাম্পিয়ন কার্ড নিন</button>
      <div className="pod">{ord.map((i) => <A key={i} to={"/d/" + p.win[i]} className={"p" + (i + 1)}>{i === 0 ? <img src={img("st_tiger_king")} width={210} height={210} alt="" /> : <Shape slug={p.win[i]} s={96} fill={i === 1 ? "#FFB03A" : "#A5E8A9"} />}<span><b>{BY[p.win[i]].bn}</b>{num(p.sc[i])}</span><i>{bn(i + 1)}</i></A>)}</div></section>
    <p className="demo">এই পেজের বিজয়ী ও স্কোর নমুনা, প্রথম সিজন শেষ হলে আসল ফল বসবে।</p>
    <ul className="past">{PAST.map((x) => <li key={x.t}><Stk id={x.icon} s={84} /><div><h2>{x.t}</h2><p><b>{BY[x.win[0]].bn}</b> জিতেছে {num(x.sc[0])} পয়েন্টে</p><small>রানার-আপ {BY[x.win[1]].bn}, শেষ ক্যাপ্টেন {x.cap}</small></div><Shape slug={x.win[0]} s={84} fill="#F0246E" /></li>)}</ul>
    <h2>সামনে যা আসছে</h2><ul className="next">{THEMES.slice(1).map((t) => <li key={t.week}><Stk id={t.icon} s={110} /><small>সপ্তাহ {bn(t.week)}</small><b>{t.title}</b></li>)}</ul>
    <button className="btn pink big" onClick={() => setModal({ kind: "sponsor" })}>একটা সপ্তাহের থিম পার্টনার হোন</button></main></>;
}

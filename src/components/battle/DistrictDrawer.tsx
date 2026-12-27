"use client";
import { useState } from "react";
import { BY, DIALOGUE, DIVISIONS, quizFor, sceneOf } from "@/data/districts";
import { STICKERS } from "@/data/stickers";
import { ACTIONS, type Action } from "@/lib/config";
import { useStore } from "@/lib/store";
import { ago, bn, mmss, num } from "@/lib/bn";
import { img } from "@/lib/img";
import { A } from "@/lib/nav";
import { Dialog } from "../ui/Dialog";
import { Icon } from "../ui/Icon";
import { Stk } from "../ui/Stk";
import { Shape } from "./Bits";
import { heat } from "../map/BangladeshMap";

export function DistrictHero({ slug, h1 }: { slug: string; h1?: boolean }) {
  const { rows, rank, ranked, home, setHome } = useStore();
  const d = BY[slug], k = rank[slug], up = k > 1 ? ranked[k - 2] : null, H = h1 ? "h1" : "h2";
  return (
    <div className="hero" style={{ backgroundImage: `url(${img(sceneOf(d).img)})` }}>
      <Shape slug={slug} s={118} fill={heat(k)} />
      <div className="ht"><H>{d.bn}</H><p>{d.en}, {DIVISIONS[d.div]} বিভাগ</p>
        <button className={"mine-b" + (home === slug ? " on" : "")} onClick={() => setHome(slug)} aria-pressed={home === slug}><Icon n={home === slug ? "check" : "home"} s={16} />{home === slug ? "আমার জেলা" : "এটা আমার জেলা"}</button></div>
      <dl><div><dt>র‍্যাংক</dt><dd>#{bn(k)}</dd></div><div><dt>পয়েন্ট</dt><dd>{num(rows[slug].score)}</dd></div><div><dt>{up ? `#${bn(k - 1)} হতে বাকি` : "এগিয়ে আছে"}</dt><dd>{num(up ? up.score - rows[slug].score + 1 : rows[slug].score - ranked[1].score)}</dd></div></dl>
    </div>
  );
}
export function WarTab({ slug }: { slug: string }) {
  const { rows, now, voted, vote, power, setModal, burst, logs, report } = useStore();
  const r = rows[slug], d = BY[slug], mine = logs.filter((l) => l.slug === slug || l.from === slug).slice(0, 20);
  const pay = (action: Action) => setModal({ kind: "pay", action, slug });
  const atk = r.attack && r.attack.until > now ? r.attack : null, sh = (r.shield ?? 0) > now;
  return (
    <div className="war">
      {atk && <div className="stat bad"><Stk id={atk.sticker} s={56} /><p><b>{BY[atk.from].bn} পতাকা গেড়েছে!</b>“{atk.line}” <span>{atk.by}</span></p><i>{mmss(atk.until - now)}</i></div>}
      {sh && <div className="stat ok"><Stk id="shield" s={56} /><p><b>ঢাল চালু আছে</b>এখন কেউ অ্যাটাক করতে পারবে না</p><i>{mmss(r.shield! - now)}</i></div>}
      <div className="free">
        <button className="btn green big" disabled={!!voted} onClick={() => vote(slug)}>{voted ? <><Icon n="check" />{voted === slug ? "আজকের ভোট দেওয়া হয়েছে" : `আজ ${BY[voted].bn} ভোট পেয়েছে`}</> : <>ফ্রি ভোট দিন +{power ? "২" : "১"}</>}</button>
        <button className="btn white big" onClick={() => setModal({ kind: "share", card: "sos", slug })}><Icon n="share" />SOS কার্ড</button>
      </div>
      <div className="taps" role="group" aria-label="ফ্রি স্টিকার ছুড়ুন">{STICKERS.filter((s) => s.free).map((s) => <button key={s.id} onClick={(e) => { burst(slug, s.id); const i = e.currentTarget; i.classList.remove("pop"); void i.offsetWidth; i.classList.add("pop"); }}><Stk id={s.id} s={54} /><span>{s.bn}</span></button>)}</div>
      <div className="acts">
        <button className="act boost" onClick={() => pay("boost")}><Stk id="bolt" s={56} /><span><b>সুপার বুস্ট</b>+{power ? "৪০" : "২০"} পয়েন্ট, স্লোগান, স্টিকার বৃষ্টি</span><strong>৳১০</strong></button>
        <button className="act attack" onClick={() => pay(atk ? "shield" : "attack")}><Stk id={atk ? "shield" : "swords"} s={56} /><span><b>{atk ? "ঢাল / অ্যাটাক" : "অ্যাটাক / ঢাল"}</b>{atk ? "শত্রুর পতাকা নামান, ১৫ মিনিট নিরাপদ" : "পতাকা গাড়ুন, নয়তো জেলা বাঁচান"}</span><strong>{atk ? "৳২০" : "৳১৫"}</strong></button>
        <button className="act captain" onClick={() => pay("captain")}><Stk id="crown" s={56} /><span><b>জেলার ক্যাপ্টেন</b>২৪ ঘণ্টা আপনার নাম ও পেজ লিংক</span><strong>৳{bn(r.captain ? r.captain.bid + 10 : ACTIONS.captain.price)}</strong></button>
      </div>
      <div className="cap">{r.captain ? <><span className="av">{r.captain.name[0]}</span><p><small>{d.bn} জেলার ক্যাপ্টেন</small><b>{r.captain.name}</b>{r.captain.tagline}</p>{r.captain.url && <a href={r.captain.url} target="_blank" rel="noopener noreferrer nofollow">পেজ দেখুন<Icon n="out" s={16} /></a>}</>
        : <><Stk id="tiger_flag" s={74} /><p><b>{d.bn} জেলার ক্যাপ্টেন নেই</b>প্রথম যিনি হবেন, পুরো জেলার মাথায় তাঁর নাম।</p></>}</div>
      <h3>যুদ্ধের খবর</h3>
      {mine.length ? <ul className="logs">{mine.map((l) => l.reported ? null : <li key={l.id}><Stk id={l.sticker} s={40} /><p><b>{l.name}</b> <small>{l.type === "attack" ? (l.slug === slug ? `${BY[l.from!].bn} থেকে অ্যাটাক` : `${BY[l.slug].bn} জেলায় অ্যাটাক`) : ACTIONS[l.type].bn}, {ago(now - l.at)}</small>{l.slogan && <span>{l.slogan}</span>}</p><button onClick={() => report(l.id)} aria-label="রিপোর্ট করুন" title="রিপোর্ট"><Icon n="flag" s={16} /></button></li>)}</ul>
        : <p className="none">এখনো কেউ এই জেলার জন্য লড়েনি। শুরুটা আপনিই করুন।</p>}
    </div>
  );
}
export function QuizCard({ slug }: { slug: string }) {
  const { quizDone, quizUsed, quizWin, power } = useStore();
  const q = quizFor(slug);
  const [pick, setPick] = useState<number | null>(null);
  const done = !!quizDone && pick === null;
  const go = (i: number) => { setPick(i); quizUsed(); if (i === q.answer) quizWin(slug); };
  return (
    <section className="quiz"><img src={img("st_tiger_quiz")} width={104} height={104} alt="" /><h3>আজকের কুইজ<small>ঠিক হলে +{power ? "৪" : "২"} পয়েন্ট</small></h3>
      {done ? <p>আজকের কুইজ খেলা হয়ে গেছে। কাল আবার আসুন।</p> : <><p>{q.q}</p>
        <div>{q.options.map((o, i) => <button key={o} disabled={pick !== null} className={pick === null ? "" : i === q.answer ? "yes" : i === pick ? "no" : ""} onClick={() => go(i)}>{o}{pick !== null && i === q.answer && <Icon n="check" s={18} />}</button>)}</div>
        {pick !== null && <p className="res" role="status">{pick === q.answer ? `একদম ঠিক! ${BY[slug].bn} পয়েন্ট পেয়ে গেল।` : `হলো না। ঠিক উত্তর: ${q.options[q.answer]}`}</p>}</>}
    </section>
  );
}
export function InfoTab({ slug, page }: { slug: string; page?: boolean }) {
  const d = BY[slug], say = DIALOGUE[slug];
  return (
    <div className="info">
      <figure><img src={img(sceneOf(d).img)} alt={sceneOf(d).bn} /><figcaption>{sceneOf(d).bn}</figcaption></figure>
      <section><h3>বিখ্যাত খাবার</h3><ul className="chips food">{d.foods.map((f) => <li key={f}>{f}</li>)}</ul></section>
      <section><h3>ঘোরার জায়গা</h3><ul className="chips spot">{d.spots.map((f) => <li key={f}>{f}</li>)}</ul></section>
      {say && <blockquote>“{say}”</blockquote>}
      <p className="fact"><b>জানেন কি?</b> {d.fact}</p>
      <QuizCard slug={slug} key={slug} />
      {!page && <A className="btn white full" to={"/d/" + slug}>{d.bn} জেলার পুরো পেজ দেখুন</A>}
    </div>
  );
}
export function Tabs() {
  const { tab, setTab } = useStore();
  return <div className="tabs" role="tablist">
    <button role="tab" aria-selected={tab === "war"} onClick={() => setTab("war")}><Stk id="swords" s={30} />যুদ্ধ</button>
    <button role="tab" aria-selected={tab === "info"} onClick={() => setTab("info")}><Stk id="passport" s={30} />জেলা পরিচিতি</button></div>;
}
export function DistrictDrawer() {
  const { open, setOpen, tab } = useStore();
  if (!open) return null;
  return <Dialog label={BY[open].bn} side onClose={() => setOpen(null)}><DistrictHero slug={open} /><Tabs />{tab === "war" ? <WarTab slug={open} /> : <InfoTab slug={open} />}</Dialog>;
}

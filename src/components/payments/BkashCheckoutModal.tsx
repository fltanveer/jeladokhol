"use client";
import { useEffect, useRef, useState } from "react";
import { BY, DISTRICTS } from "@/data/districts";
import { STICKERS } from "@/data/stickers";
import { ACTIONS, CONFIG, type Action } from "@/lib/config";
import { useStore, type Log } from "@/lib/store";
import { bn } from "@/lib/bn";
import { Dialog } from "../ui/Dialog";
import { Icon } from "../ui/Icon";
import { Stk } from "../ui/Stk";

const BAD = /1xbet|melbet|baji|casino|জুয়া/i, SHORT = /bit\.ly|tinyurl|t\.co\/|is\.gd|cutt\.ly/i;
export function BkashCheckoutModal({ action: a0, slug }: { action: Action; slug: string }) {
  const { setModal, home, rows, apply, power, say } = useStore();
  const [action, setAction] = useState(a0);
  const A = ACTIONS[action], d = BY[slug], cap = rows[slug].captain;
  const price = action === "captain" && cap ? cap.bid + 10 : A.price;
  const [step, setStep] = useState<"form" | "pay" | "wait" | "done">("form");
  const [name, setName] = useState(""), [line, setLine] = useState(""), [url, setUrl] = useState("");
  const [from, setFrom] = useState(home && home !== slug ? home : ""), [stk, setStk] = useState(action === "attack" ? "flag" : "fire");
  const [trx, setTrx] = useState(""), [last, setLast] = useState(""), [log, setLog] = useState<Log | null>(null);
  const [ref] = useState(() => "JJ-" + (1000 + Math.floor(Math.random() * 9000)));
  const applied = useRef(false);
  const err = BAD.test(name + line + url) ? "এই লেখাটা দেওয়া যাবে না। অন্য কিছু লিখুন।" : url && !/^https:\/\/.+\..+/.test(url) ? "লিংক https:// দিয়ে শুরু হতে হবে।" : SHORT.test(url) ? "ছোট করা লিংক চলবে না। পুরো লিংক দিন।" : "";
  const okForm = name.trim() && !err && (action !== "attack" || from);
  const okPay = /^[A-Z0-9]{10}$/.test(trx) && /^\d{4}$/.test(last);
  useEffect(() => {
    if (step !== "wait") return;
    // নমুনা: আসল সাইটে /api/payments/[id]/status প্রতি ৩ সেকেন্ডে দেখা হবে
    const t = setTimeout(() => {
      if (applied.current) return; applied.current = true;
      setLog(apply({ type: action, slug, from: from || undefined, name: name.trim(), slogan: line.trim(), sticker: action === "captain" ? "crown" : action === "shield" ? "shield" : stk, url: url || undefined, bid: price }));
      setStep("done");
    }, 3500);
    return () => clearTimeout(t);
  }, [step]); // eslint-disable-line
  const copy = (t: string) => navigator.clipboard?.writeText(t).then(() => say("কপি হয়েছে")).catch(() => say("কপি হয়নি, নম্বরটা চেপে ধরে কপি করুন"));
  const pts = A.pts * (power ? 2 : 1);

  return (
    <Dialog label={`${A.bn}, ${d.bn}`} onClose={() => setModal(null)}>
      <div className={"dh " + (step === "pay" || step === "wait" ? "bkash" : action)}>
        <Stk id={A.icon} s={78} /><div><h2>{step === "done" ? "কাজ হয়ে গেছে!" : `${d.bn}: ${A.bn}`}</h2><p>{step === "pay" ? `রেফারেন্স ${ref}` : step === "wait" ? "পেমেন্ট মেলানো হচ্ছে" : step === "done" ? "পেমেন্ট মিলেছে" : A.effect}</p></div><strong>৳{bn(price)}</strong>
      </div>
      <div className="db">
        {step === "form" && <>
          {(action === "attack" || action === "shield") && <div className="seg" role="radiogroup" aria-label="কী করবেন">
            {(["attack", "shield"] as Action[]).map((k) => <button key={k} role="radio" aria-checked={action === k} onClick={() => { setAction(k); setStk("flag"); }}><Stk id={ACTIONS[k].icon} s={34} /><b>{ACTIONS[k].bn} ৳{bn(ACTIONS[k].price)}</b>{k === "attack" ? "এই জেলায় পতাকা" : "এই জেলা বাঁচান"}</button>)}
          </div>}
          <div className="form">
            {action === "attack" && <label>আপনি কোন জেলার হয়ে লড়ছেন?<select id="p-from" value={from} onChange={(e) => setFrom(e.target.value)}><option value="">জেলা বাছুন</option>{DISTRICTS.filter((x) => x.slug !== slug).map((x) => <option key={x.slug} value={x.slug}>{x.bn}</option>)}</select></label>}
            <label>{action === "captain" ? "নাম বা ব্যবসার নাম" : "আপনার নাম"}<input id="p-name" value={name} maxLength={40} onChange={(e) => setName(e.target.value)} placeholder={action === "captain" ? "যেমন: মিষ্টি বাড়ি" : "যেমন: মিতু"} /></label>
            {action !== "shield" && <label><span>{action === "attack" ? "খোঁচা দিয়ে এক লাইন" : action === "captain" ? "এক লাইনের পরিচয়" : "আপনার স্লোগান"}<i>{bn(line.length)}/৮০</i></span><input id="p-line" value={line} maxLength={80} onChange={(e) => setLine(e.target.value)} placeholder={action === "attack" ? "মজা করুন, গালি নয়" : "সবাই দেখবে, সুন্দর কিছু লিখুন"} /></label>}
            {action === "captain" && <label>Facebook পেজ বা ওয়েবসাইট (না দিলেও চলবে)<input id="p-url" value={url} inputMode="url" onChange={(e) => setUrl(e.target.value.trim())} placeholder="https://facebook.com/..." /></label>}
          </div>
          {(action === "boost" || action === "attack") && <fieldset className="pick"><legend>স্টিকার বাছুন</legend>{STICKERS.filter((s) => s.kind === (action === "attack" ? "attack" : "support")).map((s) => <button key={s.id} aria-pressed={stk === s.id} onClick={() => setStk(s.id)}><Stk id={s.id} s={52} />{s.bn}</button>)}</fieldset>}
          {err && <p className="err" role="alert">{err}</p>}
          <button className="btn pink full big" disabled={!okForm} onClick={() => setStep("pay")}>৳{bn(price)} দিয়ে {action === "attack" ? (from ? BY[from].bn : "নিজের জেলা") : d.bn} পাবে +{bn(pts)}</button>
        </>}
        {step === "pay" && <>
          {CONFIG.demo && <p className="note warn">এটা ডিজাইনের ডেমো। আসল টাকা পাঠাবেন না, যেকোনো ১০ অক্ষর দিয়ে দেখুন।</p>}
          <ol className="steps">
            <li>bKash অ্যাপ খুলে <b>{CONFIG.bkashType}</b> বাছুন
              <div className="num"><span><b>{CONFIG.bkash}</b><small>{CONFIG.bkashType}</small></span><button className="btn white" onClick={() => copy(CONFIG.bkash)}><Icon n="copy" s={18} />কপি</button><span className="qr" aria-label="bKash QR এর জায়গা">QR কোড এখানে</span></div></li>
            <li>ঠিক <b>৳{bn(price)}</b> পাঠান, রেফারেন্সে লিখুন <b>{ref}</b></li>
            <li>এসএমএসে পাওয়া তথ্য দিন
              <div className="form two"><label>TrxID (১০ অক্ষর)<input id="p-trx" value={trx} maxLength={10} autoCapitalize="characters" placeholder="BGH7K92M1X" onChange={(e) => setTrx(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ""))} /></label><label>আপনার নম্বরের শেষ ৪ সংখ্যা<input id="p-last" value={last} maxLength={4} inputMode="numeric" placeholder="4821" onChange={(e) => setLast(e.target.value.replace(/\D/g, ""))} /></label></div></li>
          </ol>
          <button className="btn bk full big" disabled={!okPay} onClick={() => setStep("wait")}>ভেরিফাই ও সাবমিট করুন</button>
          <button className="link" onClick={() => setStep("form")}>আগের ধাপে ফিরুন</button>
        </>}
        {step === "wait" && <div className="center"><img className="bob" src={img("st_tiger_quiz")} width={190} height={190} alt="" /><h3>একটু দাঁড়ান, টাকাটা মিলিয়ে দেখছি</h3><p>সাধারণত কয়েক মিনিট লাগে। জানালা বন্ধ করলেও পয়েন্ট যোগ হবে।</p><div className="load"><i /></div></div>}
        {step === "done" && <div className="center"><Confetti /><img src={img("st_tiger_king")} width={210} height={210} alt="" /><h3>{action === "attack" ? `${d.bn} জেলায় এখন আপনার পতাকা!` : `${d.bn} পেল +${bn(log?.pts ?? pts)} পয়েন্ট!`}</h3><p>কার্ডটা গ্রুপে শেয়ার করুন, বাকিরাও ভোট দিতে আসবে।</p>
          <button className="btn pink full big" onClick={() => setModal({ kind: "share", card: action === "attack" ? "attack" : "captain", slug, log: log! })}><Icon n="share" />আপনার কার্ড নিন</button><button className="link" onClick={() => setModal(null)}>ম্যাপে ফিরুন</button></div>}
      </div>
    </Dialog>
  );
}
import { img } from "@/lib/img";
export function Confetti() {
  const c = ["#F0246E", "#FFC21A", "#12B3A8", "#FF7A1A", "#1597E5"];
  return <div className="conf" aria-hidden>{Array.from({ length: 36 }, (_, i) => <i key={i} style={{ left: (i * 37) % 100 + "%", background: c[i % 5], animationDelay: (i % 9) * 70 + "ms", rotate: i * 40 + "deg" }} />)}</div>;
}

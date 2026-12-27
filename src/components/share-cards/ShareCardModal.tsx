"use client";
import { useEffect, useRef, useState } from "react";
import { BY } from "@/data/districts";
import { useStore, type Log, type ShareKind } from "@/lib/store";
import { Dialog } from "../ui/Dialog";
import { Icon } from "../ui/Icon";
import { drawCard } from "./draw";
const NAMES: Record<ShareKind, string> = { sos: "জেলা বাঁচান", attack: "দখল পোস্টার", captain: "ক্যাপ্টেন সনদ", champion: "চ্যাম্পিয়ন" };
export function ShareCardModal({ card, slug, log, top, title }: { card: ShareKind; slug: string; log?: Log; top?: { slug: string; score: number }[]; title?: string }) {
  const { setModal, rank, rows, ranked, say } = useStore();
  const [kind, setKind] = useState(card), [story, setStory] = useState(false), [url, setUrl] = useState("");
  const blob = useRef<Blob | null>(null);
  const [snap] = useState(() => ({ rank: rank[slug], score: rows[slug].score, gap: rank[slug] > 1 ? ranked[0].score - rows[slug].score + 1 : rows[slug].score - ranked[1].score, top: top ?? ranked.slice(0, 3), captain: rows[slug].captain?.name }));
  const have: ShareKind[] = card === "champion" ? ["champion"] : ["sos", ...(log?.type === "attack" ? ["attack" as const] : log ? ["captain" as const] : [])];
  useEffect(() => {
    let live = true; const c = document.createElement("canvas");
    setUrl(""); drawCard(c, { ...snap, title, kind, slug: kind === "champion" ? snap.top[0].slug : slug, log }, story).then(() => { if (!live) return; c.toBlob((b) => { if (!live || !b) return; blob.current = b; setUrl(URL.createObjectURL(b)); }, "image/png"); });
    return () => { live = false; };
  }, [kind, story]); // eslint-disable-line
  const file = `jeladokhol-${slug}-${kind}.png`;
  const share = async () => {
    if (!blob.current) return; const f = new File([blob.current], file, { type: "image/png" });
    try { if (navigator.canShare?.({ files: [f] })) { await navigator.share({ files: [f], text: `${BY[slug].bn} জেলাকে জেতান! jeladokhol.com` }); return; } } catch (e) { if ((e as Error).name === "AbortError") return; }
    say("এই ব্রাউজারে শেয়ার নেই। ডাউনলোড করে পোস্ট করুন।");
  };
  return (
    <Dialog label="শেয়ার কার্ড" onClose={() => setModal(null)}>
      <div className="db share"><h2>কার্ড শেয়ার করুন, ভোট আনুন</h2>
        <div className="row"><div className="seg mini">{have.map((k) => <button key={k} aria-pressed={k === kind} onClick={() => setKind(k)}>{NAMES[k]}</button>)}</div>
          <div className="seg mini"><button aria-pressed={!story} onClick={() => setStory(false)}>পোস্ট ১:১</button><button aria-pressed={story} onClick={() => setStory(true)}>স্টোরি ৯:১৬</button></div></div>
        <div className="cvs">{url ? <img src={url} className={story ? "st" : ""} alt={`${BY[slug].bn}, ${NAMES[kind]} কার্ড`} /> : <p>কার্ড তৈরি হচ্ছে...</p>}</div>
        <div className="free"><a className="btn white big" href={url || undefined} download={file} aria-disabled={!url}><Icon n="save" />ডাউনলোড</a><button className="btn pink big" onClick={share}><Icon n="share" />শেয়ার করুন</button></div>
        <p className="hint">ছবির উপর চেপে ধরেও সেভ করতে পারেন।</p>
      </div>
    </Dialog>
  );
}

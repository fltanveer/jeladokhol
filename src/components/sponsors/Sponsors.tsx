"use client";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { CONFIG } from "@/lib/config";
import { bn, dateBn } from "@/lib/bn";
import { Dialog } from "../ui/Dialog";
import { Icon } from "../ui/Icon";
import { Stk } from "../ui/Stk";
const DAY = 86400e3;

export function FooterSponsorBanner() {
  const { setModal } = useStore();
  return (
    <aside className="spon" aria-label="স্পন্সর">
      <a href="https://facebook.com/" target="_blank" rel="noopener noreferrer nofollow sponsored"><Stk id="nouka" s={46} /><span><small>স্পন্সর</small><b>ঘাটের হাট</b>নদীর তাজা মাছ, সরাসরি বাসায়</span><Icon n="out" s={18} /></a>
      <button onClick={() => setModal({ kind: "sponsor" })}>বিজ্ঞাপন দিন <span>৳১,০০০ / ৩ দিন</span></button>
    </aside>
  );
}
export function SponsorQueueModal() {
  const { setModal, now } = useStore();
  const [tier, setTier] = useState<"footer" | "theme">("footer");
  const [f, setF] = useState({ brand: "", offer: "", url: "", phone: "" });
  const t = now || 0, s = (i: number) => `${dateBn(t + (1 + i * 3) * DAY)} থেকে ${dateBn(t + (3 + i * 3) * DAY)}`;
  const ok = f.brand.trim() && f.offer.trim() && /^https:\/\/.+\..+/.test(f.url);
  const msg = `আসসালামু আলাইকুম। জেলা দখলে ${tier === "footer" ? "ফুটার স্পন্সর (৳১,০০০ / ৩ দিন)" : "সপ্তাহের থিম পার্টনার (৳২,৫০০+)"} হতে চাই।\nব্র্যান্ড: ${f.brand}\nঅফার: ${f.offer}\nলিংক: ${f.url}\nযোগাযোগ: ${f.phone}`;
  const inp = (k: keyof typeof f, l: string, ph: string, max = 80) => <label>{l}<input id={"sp-" + k} value={f[k]} maxLength={max} placeholder={ph} onChange={(e) => setF({ ...f, [k]: e.target.value })} /></label>;
  return (
    <Dialog label="বিজ্ঞাপন দিন" onClose={() => setModal(null)} wide>
      <div className="dh gold"><Stk id="megaphone" s={84} /><div><h2>আপনার ব্র্যান্ড, ৬৪ জেলার সামনে</h2><p>আগে এলে আগে পাবেন। টাকা বেশি দিয়ে লাইন ভাঙা যায় না।</p></div></div>
      <div className="db">
        <div className="seg" role="radiogroup" aria-label="স্পন্সরের ধরন">
          <button role="radio" aria-checked={tier === "footer"} onClick={() => setTier("footer")}><b>৳১,০০০</b>ফুটার ব্যানার, ৩ দিন</button>
          <button role="radio" aria-checked={tier === "theme"} onClick={() => setTier("theme")}><b>৳২,৫০০+</b>সপ্তাহের থিম পার্টনার</button>
        </div>
        {tier === "footer" ? (
          <ol className="queue">
            <li className="now"><b>এখন চলছে</b><span>ঘাটের হাট</span><em>আর ১ দিন ৪ ঘণ্টা</em></li>
            <li><b>সিরিয়াল ১</b><span>পিঠা ঘর</span><em>{s(0)}</em></li>
            <li className="free"><b>সিরিয়াল ২</b><span>ফাঁকা, নিতে পারেন</span><em>{s(1)}</em></li>
          </ol>
        ) : <p className="note">সপ্তাহে একটাই ব্র্যান্ড। থিমের ঠিক নিচে নাম থাকবে, চ্যাম্পিয়ন কার্ডেও থাকবে। এই সপ্তাহের জায়গা ফাঁকা আছে।</p>}
        <div className="form">
          {inp("brand", "ব্র্যান্ডের নাম", "যেমন: পিঠা ঘর", 40)}{inp("offer", "এক লাইনের অফার", "যেমন: প্রথম অর্ডারে ২০% ছাড়")}
          {inp("url", "পেজ বা ওয়েবসাইট লিংক", "https://facebook.com/...", 200)}{inp("phone", "ফোন বা ইমেইল", "যেভাবে যোগাযোগ করব", 60)}
        </div>
        {ok ? <a className="btn wa full" href={`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`} target="_blank" rel="noopener noreferrer">WhatsApp-এ বুকিং পাঠান</a>
          : <button className="btn wa full" disabled>নাম, অফার ও https লিংক দিলে বুকিং পাঠানো যাবে</button>}
      </div>
    </Dialog>
  );
}

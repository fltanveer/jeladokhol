"use client";
import { useEffect, useState } from "react";
import { BY } from "@/data/districts";
import { THEME } from "@/data/weekly-themes";
import { useStore } from "@/lib/store";
import { bn, num } from "@/lib/bn";
import { img } from "@/lib/img";
import { BangladeshMap, HEAT } from "../map/BangladeshMap";
import { DistrictSearch, Header, Leaderboard, LiveWarTicker, PowerHourBanner } from "../battle/Bits";
import { FooterSponsorBanner } from "../sponsors/Sponsors";
export function Home() {
  const { home, setHome, openDistrict, rank, rows, ranked, voted, vote, now, setModal } = useStore();
  const [ready, setReady] = useState(false); useEffect(() => setReady(now > 0), [now]);
  const k = home ? rank[home] : 0, gap = home ? (k > 1 ? ranked[k - 2].score - rows[home].score + 1 : 0) : 0;
  const me = ready && home;
  return (
    <div className="homep"><Header /><PowerHourBanner />
      <main>
        <section className="sea" style={{ backgroundImage: `url(${img("bg_wide")})` }}>
          <div className="title"><h1>{THEME.title}</h1><p>ভোট দিন, দখল করুন, জেলাকে ১ নম্বরে তুলুন।</p></div>
          <BangladeshMap />
          <div className="guide">
            <div className="bub">{me ? <><b>{k === 1 ? `${BY[home].bn} সবার উপরে!` : `${BY[home].bn} এখন ${bn(k)} নম্বরে`}</b><span>{voted ? "আজকের ভোট শেষ। এবার বন্ধুদের ডাকুন!" : k === 1 ? "ধরে রাখতে হলে আজকের ভোটটা দিন।" : `আর ${num(gap)} পয়েন্ট পেলে এক ধাপ উপরে।`}</span>{voted ? <button className="btn white" onClick={() => setModal({ kind: "share", card: "sos", slug: home })}>SOS কার্ড শেয়ার</button> : <button className="btn pink" onClick={() => vote(home)}>ফ্রি ভোট দিন</button>}</>
              : <><b>আপনার জেলা কোনটা?</b><DistrictSearch id="homepick" label="জেলার নাম লিখুন" onPick={(s) => { setHome(s); openDistrict(s); }} /></>}</div>
            <img src={img(me && k <= 3 ? "st_tiger_king" : me ? "st_tiger_shout" : "st_tiger_flag")} alt="" width={250} height={250} />
          </div>
          <div className="legend" aria-hidden><span>পিছিয়ে</span>{HEAT.map((c) => <i key={c} style={{ background: c }} />)}<span>শীর্ষে</span></div>
        </section>
        <section className="side"><LiveWarTicker /><DistrictSearch onPick={openDistrict} /><Leaderboard /><p className="demo">ডিজাইন ডেমো: পয়েন্ট, নাম ও যুদ্ধের খবর সব নমুনা।</p><FooterSponsorBanner /></section>
      </main>
      {me && <div className="mybar"><button onClick={() => openDistrict(home)}><b>{BY[home].bn}</b><span>#{bn(k)}, {num(rows[home].score)} পয়েন্ট</span></button><button className="btn pink" disabled={!!voted} onClick={() => vote(home)}>{voted ? "ভোট দেওয়া শেষ" : "ফ্রি ভোট"}</button></div>}
    </div>
  );
}

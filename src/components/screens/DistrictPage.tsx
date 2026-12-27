"use client";
import { BY, DISTRICTS } from "@/data/districts";
import { A } from "@/lib/nav";
import { bn } from "@/lib/bn";
import { useStore } from "@/lib/store";
import { Header, PowerHourBanner, Shape } from "../battle/Bits";
import { DistrictHero, InfoTab, WarTab } from "../battle/DistrictDrawer";
import { heat } from "../map/BangladeshMap";
export function DistrictPage({ slug }: { slug: string }) {
  const { rank } = useStore(); const d = BY[slug];
  if (!d) return <><Header /><main className="page"><h1>এই জেলাটা পাওয়া যায়নি</h1><A to="/" className="btn pink">ম্যাপে ফিরুন</A></main></>;
  return <><Header /><PowerHourBanner /><main className="page"><DistrictHero slug={slug} h1 /><div className="two"><div className="panel"><h2>যুদ্ধের ময়দান</h2><WarTab slug={slug} /></div><div className="panel"><h2>জেলা পরিচিতি</h2><InfoTab slug={slug} page /></div></div>
    <h2>{d.bn} জেলার আশপাশের প্রতিদ্বন্দ্বী</h2><div className="near">{DISTRICTS.filter((x) => x.slug !== slug).sort((a, b) => Math.hypot(a.cx - d.cx, a.cy - d.cy) - Math.hypot(b.cx - d.cx, b.cy - d.cy)).slice(0, 6).map((x) => <A key={x.slug} to={"/d/" + x.slug}><Shape slug={x.slug} s={76} fill={heat(rank[x.slug])} /><b>{x.bn}</b><span>#{bn(rank[x.slug])}</span></A>)}</div></main></>;
}

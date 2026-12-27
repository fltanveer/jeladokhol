"use client";
import type { ReactNode } from "react";
import { StoreProvider, useStore } from "@/lib/store";
import { A } from "@/lib/nav";
import { DistrictDrawer } from "../battle/DistrictDrawer";
import { BkashCheckoutModal } from "../payments/BkashCheckoutModal";
import { ShareCardModal } from "../share-cards/ShareCardModal";
import { SponsorQueueModal } from "../sponsors/Sponsors";
import { Dialog } from "../ui/Dialog";
import { Stk } from "../ui/Stk";
function Layer() {
  const { modal: m, setModal, toast } = useStore(), x = () => setModal(null);
  return <><DistrictDrawer />
    {m?.kind === "pay" && <BkashCheckoutModal action={m.action} slug={m.slug} />}
    {m?.kind === "share" && <ShareCardModal card={m.card} slug={m.slug} log={m.log} top={m.top} title={m.title} />}
    {m?.kind === "sponsor" && <SponsorQueueModal />}
    {m?.kind === "menu" && <Dialog label="মেনু" onClose={x}><div className="db menu"><A to="/" onClick={x}><Stk id="flag" s={52} />যুদ্ধের ম্যাপ</A><A to="/hall-of-fame" onClick={x}><Stk id="trophy" s={52} />হল অব ফেম</A><button onClick={() => setModal({ kind: "sponsor" })}><Stk id="megaphone" s={52} />বিজ্ঞাপন দিন</button></div></Dialog>}
    <div className="toast" role="status" aria-live="polite">{toast && <span>{toast}</span>}</div></>;
}
export const Shell = ({ children }: { children: ReactNode }) => <StoreProvider>{children}<Layer /></StoreProvider>;

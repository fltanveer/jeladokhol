import { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { NavCtx } from "@/lib/nav";
import { Shell } from "@/components/screens/Shell";
import { Home } from "@/components/screens/Home";
import { DistrictPage } from "@/components/screens/DistrictPage";
import { HallOfFame } from "@/components/screens/HallOfFame";
import { Admin } from "@/components/screens/Admin";
import { useStore } from "@/lib/store";
const toHash = (p: string) => (p === "/" ? "#home" : "#" + p.slice(1).replace("/", "-"));
const Close = ({ k }: { k: string }) => { const s = useStore(); useEffect(() => { s.setOpen(null); s.setModal(null); scrollTo(0, 0); }, [k]); return null; };
function App() {
  const [h, setH] = useState(location.hash.slice(1) || "home");
  useEffect(() => { const f = () => setH(location.hash.slice(1) || "home"); addEventListener("hashchange", f); return () => removeEventListener("hashchange", f); }, []);
  const nav = useMemo(() => ({ go: (p: string) => { location.hash = toHash(p); setH(toHash(p).slice(1)); }, href: toHash }), []);
  return <NavCtx.Provider value={nav}><Shell><Close k={h} />{h === "hall-of-fame" ? <HallOfFame /> : h === "admin" ? <Admin /> : h.startsWith("d-") ? <DistrictPage slug={h.slice(2)} /> : <Home />}</Shell></NavCtx.Provider>;
}
createRoot(document.getElementById("root")!).render(<App />);

import { BY } from "@/data/districts";
import { THEME } from "@/data/weekly-themes";
import { img } from "@/lib/img";
import { bn, num } from "@/lib/bn";
import type { Log, ShareKind } from "@/lib/store";

/** কার্ড সরাসরি ক্যানভাসে আঁকা, তাই ১০৮০px PNG সব ফোনে একই রকম হয় */
export type CardData = { kind: ShareKind; slug: string; rank: number; score: number; gap: number; top: { slug: string; score: number }[]; log?: Log; captain?: string; title?: string };
const INK = "#06281F", D = '"Baloo Da 2","Hind Siliguri",sans-serif', B = '"Hind Siliguri",sans-serif';
const cache = new Map<string, Promise<HTMLImageElement>>();
const pic = (n: string) => { if (!cache.has(n)) cache.set(n, new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = img(n); })); return cache.get(n)!; };

export async function drawCard(cv: HTMLCanvasElement, c: CardData, story: boolean) {
  const W = 1080, H = story ? 1920 : 1080, F = 168; cv.width = W; cv.height = H;
  const x = cv.getContext("2d")!, d = BY[c.slug];
  await Promise.all(["800 90px " + D, "700 40px " + D, "600 40px " + B, "500 40px " + B].map((f) => document.fonts.load(f, "জেলা JELA").catch(() => [])));
  const stk = async (id: string, cx: number, cy: number, s: number, rot = 0) => { const i = await pic("st_" + id); x.save(); x.translate(cx, cy); x.rotate(rot); x.drawImage(i, -s / 2, -s / 2, s, s); x.restore(); };
  const fit = (t: string, max: number, size: number, w = 800, f = D) => { do { x.font = `${w} ${size}px ${f}`; size -= 2; } while (x.measureText(t).width > max && size > 24); };
  const text = (t: string, cx: number, y: number, size: number, o: { w?: number; f?: string; c?: string; s?: string; lw?: number; max?: number; al?: CanvasTextAlign } = {}) => {
    x.textAlign = o.al || "center"; x.textBaseline = "alphabetic"; fit(t, o.max || W - 110, size, o.w, o.f); x.lineJoin = "round";
    if (o.s) { x.strokeStyle = o.s; x.lineWidth = o.lw || 18; x.strokeText(t, cx, y); } x.fillStyle = o.c || INK; x.fillText(t, cx, y);
  };
  const wrap = (t: string, cx: number, y: number, size: number, max: number, o: any = {}) => {
    x.font = `${o.w || 600} ${size}px ${o.f || B}`; const ls: string[] = [""]; t.split(" ").forEach((w) => { const n = ls[ls.length - 1]; if (x.measureText(n + " " + w).width > max && n) ls.push(w); else ls[ls.length - 1] = (n + " " + w).trim(); });
    ls.slice(0, 3).forEach((l, i) => text(l, cx, y + i * size * 1.3, size, { ...o, w: o.w || 600, f: o.f || B, max }));
  };
  const box = (a: number, b: number, w: number, h: number, r: number, fill: string, lip = 10) => { x.beginPath(); x.roundRect(a, b + lip, w, h, r); x.fillStyle = INK; x.fill(); x.beginPath(); x.roundRect(a, b, w, h, r); x.fillStyle = fill; x.fill(); x.lineWidth = 6; x.strokeStyle = INK; x.stroke(); };
  const rays = (cy: number, a: string, b: string) => { x.fillStyle = a; x.fillRect(0, 0, W, H); x.fillStyle = b; for (let i = 0; i < 16; i++) { const t = (i / 16) * Math.PI * 2; x.beginPath(); x.moveTo(W / 2, cy); x.lineTo(W / 2 + Math.cos(t) * 2400, cy + Math.sin(t) * 2400); x.lineTo(W / 2 + Math.cos(t + 0.196) * 2400, cy + Math.sin(t + 0.196) * 2400); x.fill(); } };
  const shape = (slug: string, cx: number, cy: number, size: number, fill: string) => {
    const n = BY[slug].d.match(/-?[\d.]+/g)!.map(Number); let a = 1e9, b = 1e9, e = -1e9, f = -1e9; n.forEach((v, i) => (i % 2 ? ((b = Math.min(b, v)), (f = Math.max(f, v))) : ((a = Math.min(a, v)), (e = Math.max(e, v)))));
    const k = size / Math.max(e - a, f - b), p = new Path2D(BY[slug].d); x.lineJoin = "round";
    [[26, INK], [0, fill]].forEach(([o, col]) => { x.save(); x.translate(cx, cy + +o); x.scale(k, k); x.translate(-(a + e) / 2, -(b + f) / 2); x.fillStyle = x.strokeStyle = col as string; x.lineWidth = 10 / k; if (!o) x.strokeStyle = INK; x.stroke(p); x.fill(p); x.restore(); });
  };
  const top3 = (y: number, h = 92) => c.top.slice(0, 3).forEach((t, i) => { const me = t.slug === c.slug; box(110, y + i * (h + 24), W - 220, h, 26, me ? "#FFC21A" : "#fff", 8); const by = y + i * (h + 24) + h * 0.66; text(bn(i + 1), 170, by, 50); text(BY[t.slug].bn, 225, by, 48, { al: "left", w: 700, max: 420 }); text(num(t.score), W - 150, by, 50, { al: "right" }); });

  if (c.kind === "sos") {
    rays(story ? 640 : 380, "#F0246E", "#FF4C8A");
    text(story ? "জরুরি!" : "জরুরি! জেলা বাঁচান!", W / 2, story ? 210 : 140, story ? 170 : 104, { c: "#FFE36B", s: INK, lw: 26 });
    if (story) text("জেলা বাঁচান!", W / 2, 350, 100, { c: "#fff", s: INK, lw: 22 });
    const y = story ? 690 : 350; shape(c.slug, 330, y, story ? 440 : 290, "#FFC21A"); await stk("tiger_shout", 760, y, story ? 570 : 380);
    const g = story ? 1090 : 610;
    text(`${d.bn} এখন ${bn(c.rank)} নম্বরে!`, W / 2, g, story ? 112 : 88, { c: "#fff", s: INK, lw: 24 });
    text(c.rank === 1 ? `পেছনে মাত্র ${num(c.gap)} পয়েন্ট দূরে শত্রু` : `১ নম্বর হতে আর ${num(c.gap)} পয়েন্ট বাকি`, W / 2, g + (story ? 84 : 66), story ? 56 : 46, { c: "#fff", w: 700 });
    if (story) top3(1250, 104); else { box(190, 740, 700, 100, 50, "#FFC21A"); text("এখনই ফ্রি ভোট দিন", W / 2, 808, 54); }
  } else if (c.kind === "attack") {
    const y = story ? 260 : 0, a = c.log?.from ? BY[c.log.from].bn : "শত্রুপক্ষ"; x.fillStyle = "#fff"; x.fillRect(0, 0, W, H);
    x.fillStyle = "#FFE36B"; x.fillRect(0, 0, W, H); x.fillStyle = "#E11D48"; x.fillRect(0, y, W, 170); x.fillStyle = INK; x.fillRect(0, y + 170, W, 12);
    if (story) text("জেলা দখল সংবাদ", W / 2, 180, 96);
    text("ব্রেকিং নিউজ: দখল!", W / 2, y + 122, 104, { c: "#fff" });
    text(`${d.bn} দখল করল`, W / 2, y + 285, 84); text(`${a}!`, W / 2, y + (story ? 445 : 420), story ? 150 : 124, { c: "#E11D48", s: "#fff", lw: 22 });
    const cy = y + (story ? 820 : 600); shape(c.slug, W / 2, cy, story ? 520 : 270, "#fff"); await stk(c.log?.sticker || "flag", W / 2, cy - 30, story ? 400 : 240, -0.06);
    if (story) wrap(`“${c.log?.slogan || "আজ থেকে এই এলাকা আমাদের!"}”`, W / 2, y + 1240, 58, 900, { f: D, w: 700 }); else wrap(`“${c.log?.slogan || "আজ থেকে এই এলাকা আমাদের!"}”`, W / 2, 800, 42, 940, { f: D, w: 700 });
    text(`সৌজন্যে: ${c.log?.name || "এক যোদ্ধা"}`, W / 2, story ? H - F - 60 : H - F - 24, 40, { f: B, w: 600 });
  } else if (c.kind === "captain") {
    x.fillStyle = "#065F46"; x.fillRect(0, 0, W, H); [["#FFC21A", 34], ["#F0246E", 58], ["#FFF8E3", 74]].forEach(([k, o]) => { x.beginPath(); x.roundRect(+o, +o, W - +o * 2, H - F - +o * 2 + 20, 60 - +o / 3); x.fillStyle = k as string; x.fill(); x.strokeStyle = INK; x.lineWidth = 5; x.stroke(); });
    const cap = c.log?.type === "captain" || !c.log, s = story ? 1 : 0;
    await stk(cap ? "tiger_king" : "tiger_flag", W / 2, s ? 460 : 270, s ? 580 : 330);
    text(cap ? `${d.bn} জেলার ক্যাপ্টেন` : `${d.bn} জেলার যোদ্ধা`, W / 2, s ? 870 : 510, s ? 82 : 70, { max: 860, c: "#C2094F" });
    text(c.log?.name || c.captain || "আপনার নাম", W / 2, s ? 1040 : 625, s ? 140 : 108, { max: 860 });
    wrap(`“${c.log?.slogan || "আমার জেলা, আমার গর্ব"}”`, W / 2, s ? 1150 : 700, s ? 54 : 42, 820);
    box(W / 2 - 250, s ? 1420 : 775, 500, s ? 110 : 84, 50, "#FFC21A", 8); text(`+${bn(c.log?.pts || 60)} পয়েন্ট, সপ্তাহ ${bn(THEME.week)}`, W / 2, s ? 1493 : 832, s ? 52 : 44);
  } else {
    rays(story ? 620 : 380, "#FFC21A", "#FFD95C");
    text(c.title ? "সপ্তাহের চ্যাম্পিয়ন" : `সপ্তাহ ${bn(THEME.week)} চ্যাম্পিয়ন`, W / 2, story ? 210 : 130, story ? 100 : 82, { c: "#fff", s: INK, lw: 20 });
    await stk("trophy", story ? 300 : 260, story ? 640 : 380, story ? 440 : 330); await stk("tiger_king", 740, story ? 610 : 370, story ? 620 : 430);
    text(BY[c.top[0].slug].bn, W / 2, story ? 1090 : 690, story ? 180 : 130, { c: "#F0246E", s: INK, lw: 28 });
    text(c.title || THEME.title, W / 2, story ? 1235 : 800, story ? 52 : 44, { w: 700 }); if (story) top3(1300, 98); else text(`${num(c.top[0].score)} পয়েন্ট`, W / 2, 876, 62);
  }
  x.fillStyle = INK; x.fillRect(0, H - F, W, F); const cs = ["#F0246E", "#FFC21A", "#12B3A8", "#FF7A1A"]; for (let i = 0; i < 27; i++) { x.beginPath(); x.arc(20 + i * 40, H - F, 20, 0, Math.PI); x.fillStyle = cs[i % 4]; x.fill(); }
  await stk("flag", 92, H - 72, 112); text("জেলা দখল", 160, H - 52, 66, { al: "left", c: "#fff" }); text("আপনার জেলা কত নম্বরে? ভোট দিন", W - 50, H - 86, 34, { al: "right", c: "#FFE36B", f: B, w: 600, max: 580 }); text("jeladokhol.com", W - 50, H - 34, 44, { al: "right", c: "#fff", w: 700 });
}

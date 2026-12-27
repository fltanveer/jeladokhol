export const bn = (v: number | string) => String(v).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[+d]);
export const num = (v: number) => bn(v.toLocaleString("en-IN"));
export const pad = (v: number) => bn(String(v).padStart(2, "0"));
export const mmss = (ms: number) => {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `${pad(Math.floor(s / 60))}:${pad(s % 60)}`;
};

/** ঢাকার সময় সারা বছর UTC+6, তাই সরাসরি অফসেট দিয়েই হিসাব চলে */
const BD = 6 * 3600e3;
export const dhaka = (now: number) => new Date(now + BD);
export const isPowerHour = (now: number) => now > 0 && dhaka(now).getUTCHours() === 21;
export const isFinal = (now: number) => isPowerHour(now) && dhaka(now).getUTCDay() === 5;
export const powerEnds = (now: number) => {
  const d = dhaka(now);
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), 22) - BD;
};
/** পরের শুক্রবার রাত ১০টা */
export const seasonEnds = (now: number) => {
  const d = dhaka(now);
  const t = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + ((5 - d.getUTCDay() + 7) % 7), 22) - BD;
  return t > now ? t : t + 7 * 86400e3;
};
const MON = ["জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"];
export const dateBn = (t: number) => { const d = dhaka(t); return `${bn(d.getUTCDate())} ${MON[d.getUTCMonth()]}`; };
export const ago = (ms: number) => {
  const m = Math.floor(ms / 60000);
  return m < 1 ? "এইমাত্র" : m < 60 ? `${bn(m)} মিনিট আগে` : `${bn(Math.floor(m / 60))} ঘণ্টা আগে`;
};

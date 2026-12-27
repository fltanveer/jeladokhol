import info from "./districts-info.json";
import paths from "./map-paths.json";

export type Division = "dhaka" | "chattogram" | "sylhet" | "rajshahi" | "khulna" | "barishal" | "rangpur" | "mymensingh";
export type District = {
  slug: string; bn: string; en: string; div: Division;
  foods: string[]; spots: string[]; fact: string; alt: string;
  d: string; cx: number; cy: number; r: number;
};
export const DIVISIONS: Record<Division, string> = {
  dhaka: "ঢাকা", chattogram: "চট্টগ্রাম", sylhet: "সিলেট", rajshahi: "রাজশাহী",
  khulna: "খুলনা", barishal: "বরিশাল", rangpur: "রংপুর", mymensingh: "ময়মনসিংহ",
};
const MEGHNA = ["cumilla", "brahmanbaria", "chandpur", "noakhali", "lakshmipur", "feni"];
/** জেলার হেডারে কোন আঁকা দৃশ্য যাবে; আসল ছবি এলে শুধু এখানে বদলালেই হবে */
export const sceneOf = (d: { slug: string; div: Division }) => (MEGHNA.includes(d.slug) ? { img: "pc_meghna", bn: "মেঘনা পাড়ের আঁকা দৃশ্য" } : { img: "pc_" + d.div, bn: `${DIVISIONS[d.div]} বিভাগের আঁকা দৃশ্য` });
export const LAND = paths.land;
export const DISTRICTS = (info as any[]).map((i) => ({ ...i, ...(paths.d as any)[i.slug] })) as District[];
export const BY = Object.fromEntries(DISTRICTS.map((d) => [d.slug, d])) as Record<string, District>;

export const DIALOGUE: Record<string, string> = {
  dhaka: "মামা, জ্যামে বইসা আছি, ৫ মিনিটেই আইতাসি!",
  cumilla: "আসল মাতৃভান্ডার ছাড়া বাকি সব রসমালাই নকল ভাই!",
  barishal: "মোরা বরিশাইল্যা, লঞ্চে না উঠলে ঘুম আইয়ে না!",
  sylhet: "কিতা খবর ভাই, চা খাইছইন নি?",
  chattogram: "আঁরা চাটগাঁইয়া, মেজবান ছাড়া দাওয়াত অয় না!",
  rangpur: "হামরা অংপুরের মানুষ, বাহে!",
};

type Quiz = { q: string; options: string[]; answer: number };
const FIXED: Record<string, Quiz> = {
  dhaka: { q: "ঢাকার লালবাগ কেল্লার নির্মাণকাজ কে শুরু করেছিলেন?", options: ["শায়েস্তা খান", "যুবরাজ মুহাম্মদ আজম", "নবাব সলিমুল্লাহ", "ইসলাম খান"], answer: 1 },
  cumilla: { q: "কুমিল্লার বিখ্যাত প্রাচীন বৌদ্ধ বিহারের নাম কী?", options: ["পাহাড়পুর বিহার", "মহাস্থানগড়", "শালবন বিহার", "কান্তজিউ মন্দির"], answer: 2 },
  barishal: { q: "‘ধান, নদী, খাল, এই তিনে...’ প্রবাদটি কোন জেলার?", options: ["খুলনা", "বরিশাল", "চাঁদপুর", "পটুয়াখালী"], answer: 1 },
  sylhet: { q: "উপমহাদেশের প্রথম বাণিজ্যিক চা বাগান কোনটি?", options: ["লাক্কাতুরা", "মালনীছড়া", "শ্রীমঙ্গল টি এস্টেট", "জাফলং টি গার্ডেন"], answer: 1 },
};
/** বাকি জেলার কুইজ জেলার নিজের তথ্য থেকেই তৈরি হয়; ভুল উত্তরগুলো অন্য বিভাগ থেকে আসে */
export function quizFor(slug: string): Quiz {
  if (FIXED[slug]) return FIXED[slug];
  const d = BY[slug], i = DISTRICTS.indexOf(d);
  const others = DISTRICTS.filter((o) => o.div !== d.div);
  const wrong: string[] = [];
  for (let k = 0; wrong.length < 3; k++) {
    const w = others[(i * 7 + k * 13) % others.length].spots[0];
    if (!wrong.includes(w)) wrong.push(w);
  }
  const answer = i % 4, options = [...wrong];
  options.splice(answer, 0, d.spots[0]);
  return { q: `এর মধ্যে কোনটা ${d.bn} জেলায়?`, options, answer };
}
const norm = (s: string) => s.toLowerCase().replace(/[\s'’\-]/g, "").replace(/য়/g, "য়").replace(/ড়/g, "ড়").replace(/ঢ়/g, "ঢ়");
export function searchDistricts(q: string) {
  const n = norm(q);
  if (!n) return [];
  const rank = (d: District) => {
    const keys = [d.bn, d.en, ...d.alt.split(" ")].map(norm).filter(Boolean);
    return keys.some((k) => k.startsWith(n)) ? 0 : keys.some((k) => k.includes(n)) ? 1 : 9;
  };
  return DISTRICTS.map((d) => [rank(d), d] as const).filter((x) => x[0] < 9).sort((a, b) => a[0] - b[0]).map((x) => x[1]).slice(0, 6);
}

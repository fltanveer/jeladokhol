import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BY, DISTRICTS } from "@/data/districts";
import { DistrictPage } from "@/components/screens/DistrictPage";
type P = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => DISTRICTS.map((d) => ({ slug: d.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const d = BY[(await params).slug]; if (!d) return {};
  return { title: `${d.bn} জেলা`, description: `${d.bn} জেলার বিখ্যাত খাবার ${d.foods.join(", ")}, ঘোরার জায়গা ${d.spots.join(", ")}। ভোট দিয়ে ${d.bn} জেলাকে ১ নম্বরে তুলুন।` };
}
export default async function Page({ params }: P) { const { slug } = await params; if (!BY[slug]) notFound(); return <DistrictPage slug={slug} />; }

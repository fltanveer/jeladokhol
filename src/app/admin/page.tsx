import type { Metadata } from "next";
import { Admin } from "@/components/screens/Admin";
export const metadata: Metadata = { title: "অ্যাডমিন", robots: { index: false } };
export default function Page() { return <Admin />; }

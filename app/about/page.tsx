import type { Metadata } from "next";
import About from "@/components/sections/About";
import Tools from "@/components/sections/Tools";

export const metadata: Metadata = { title: "About", description: "About Sumit Mitra, independent video editor and visual storyteller.", alternates: { canonical: "/about" } };

export default function AboutPage() {
  return <main className="pt-20"><About /><Tools /></main>;
}

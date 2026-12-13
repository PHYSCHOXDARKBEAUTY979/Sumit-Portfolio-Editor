import type { Metadata } from "next";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";

export const metadata: Metadata = { title: "Services", description: "Video editing services: YouTube, Reels, cinematic, promotional, color grading and sound design.", alternates: { canonical: "/services" } };

export default function ServicesPage() {
  return <main className="pt-20"><Services /><Process /></main>;
}

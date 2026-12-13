import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--font-serif" });
const sans = Inter({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--font-sans" });

const site = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: "Sumit Mitra — Video Editor & Visual Storyteller", template: "%s | Sumit Mitra" },
  description: "Creative video editing for creators, brands and businesses. Thoughtful editing, cinematic storytelling, content that connects.",
  alternates: { canonical: "/" },
  openGraph: { title: "Sumit Mitra — Video Editor & Visual Storyteller", description: "Every frame has a story. I make it unforgettable.", type: "website", siteName: "Sumit Mitra", locale: "en_IN" },
  twitter: { card: "summary_large_image", title: "Sumit Mitra — Video Editor", description: "Every frame has a story. I make it unforgettable." },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

// Only facts you've provided: name, role, country, site URL.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sumit Mitra",
  jobTitle: "Freelance Video Editor",
  url: site,
  workLocation: { "@type": "Country", name: "India" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2 focus:text-ivory">Skip to content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        <Header />
        <div id="main">{children}</div>
        <Footer />
      </body>
    </html>
  );
}

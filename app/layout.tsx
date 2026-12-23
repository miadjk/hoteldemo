import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { DemoProvider } from "@/components/DemoDialog";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileBar } from "@/components/MobileBar";
import { Promo } from "@/components/Promo";
import { site } from "@/data/site";
import "./globals.css";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-cormorant", display: "swap" });
// latin-ext carries the peso sign.
const sans = DM_Sans({ subsets: ["latin", "latin-ext"], weight: ["400", "700"], variable: "--font-dm-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Mati City, Davao Oriental`, template: `%s | ${site.name}` },
  description: site.description,
};

export const viewport: Viewport = { themeColor: "#FBF7F0" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-PH" className={`${serif.variable} ${sans.variable}`} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed! focus:top-3 focus:left-3 focus:z-50 focus:bg-palm focus:px-5! focus:py-3! focus:font-bold focus:text-white">Skip to content</a>
        <DemoProvider>
          <Promo />
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">{children}</main>
          <Footer />
          <MobileBar />
        </DemoProvider>
      </body>
    </html>
  );
}

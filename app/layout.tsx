import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { indexable, site, siteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  ...(siteUrl && { metadataBase: new URL(siteUrl), alternates: { canonical: "/" } }),
  robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
  title: site.title,
  description: site.description,
  openGraph: {
    title: site.shareTitle,
    description: "Customer profiles, follow-ups, bookings and payments in one place, connected with Growchat.",
    type: "website",
    siteName: "GrowDesk",
    ...(siteUrl && { url: "/", images: [{ url: "/img/calendar.webp", width: 1440, height: 900, alt: "GrowDesk booking calendar" }] }),
  },
  twitter: { card: "summary_large_image", title: site.shareTitle, description: site.description },
};

export const viewport: Viewport = {
  themeColor: "#4f46e5",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}

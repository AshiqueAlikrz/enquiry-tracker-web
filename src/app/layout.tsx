import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { BRAND } from "@/lib/constants";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: BRAND.name,
  description: BRAND.description,
  applicationName: BRAND.name,
  // The icons and sharing image are added by Next.js from the files in this folder.
  openGraph: {
    type: "website",
    siteName: BRAND.name,
    title: "How can we help you today?",
    description: BRAND.description,
  },
  twitter: { card: "summary_large_image" },
  // Stops iOS turning numbers in enquiries into links. Phone numbers already have their own.
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: BRAND.themeColor };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={geist.variable}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}

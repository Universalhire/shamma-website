import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  icons: { icon: "/favicon.png", apple: "/favicon.png", shortcut: "/favicon.png" },
  title: { default: "Recruitment CRM for Agencies | Shamma", template: "%s" },
  description: "Shamma is the AI-native recruitment CRM for 3-50 seat agencies. Semantic candidate search, autonomous AI agents, and transparent pricing. Replace Bullhorn in 7 days.",
  metadataBase: new URL("https://shamma.ai"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://shamma.ai",
    siteName: "Shamma",
    title: "Recruitment CRM for Agencies | Shamma",
    description: "Shamma is the AI-native recruitment CRM for 3-50 seat agencies. Semantic candidate search, autonomous AI agents, and transparent pricing.",
  },
  twitter: {
    card: "summary_large_image",
    site: "@shammaai",
    title: "Recruitment CRM for Agencies | Shamma",
    description: "Shamma is the AI-native recruitment CRM for 3-50 seat agencies. Semantic candidate search, autonomous AI agents, and transparent pricing.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

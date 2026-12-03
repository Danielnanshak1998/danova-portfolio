import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});

const SITE_URL = "https://danova-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Daniel Emmanuel | DanovaAnalytics — AI Automation, Data & Software",
  description:
    "Portfolio of Daniel Emmanuel (DanovaAnalytics): AI Workflow Automation, Data & Research Analysis (OpsPulse AI), Full-Stack Software Development, Graphic Design, and Agensi Creator Skills.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "DanovaAnalytics",
    title: "Daniel Emmanuel | DanovaAnalytics — AI Automation, Data & Software",
    description:
      "AI Workflow Automation, Data & Research Analysis (OpsPulse AI), Full-Stack SaaS Development, Agensi AI Agent Skills, and Brand Design.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Daniel Emmanuel | DanovaAnalytics — AI Automation, Data & Software",
    description:
      "AI Workflow Automation, Data & Research Analysis (OpsPulse AI), Full-Stack SaaS Development, Agensi AI Agent Skills, and Brand Design.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased bg-[#070b12] text-slate-100 selection:bg-sky-500 selection:text-white`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
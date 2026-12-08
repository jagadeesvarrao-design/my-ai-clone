import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jagadeesh.AI — Interactive Project Portfolio & Technical Assistant",
  description:
    "Explore Peddada Jagadeeswara Rao's 25 AI, RAG, and full-stack projects. Ask anything from beginner-friendly overviews to deep architectural breakdowns and live demo links.",
  openGraph: {
    title: "Jagadeesh.AI — Interactive Project Portfolio",
    description:
      "Ask about Jagadeesh's 25 projects, tech stacks, engineering challenges, and live demos in any style of English.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#06060b",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full dark antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#06060b] text-zinc-100 selection:bg-violet-500/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}

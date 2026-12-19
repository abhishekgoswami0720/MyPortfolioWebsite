import type { Metadata } from "next";
import { Cinzel, Inter } from "next/font/google";
import { profile } from "@/lib/content";
import "./globals.css";

const cinzel = Cinzel({ variable: "--font-cinzel", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  title: `${profile.name} · Portfolio`,
  description: `${profile.name}: ${profile.study}. Projects, hackathons and experience.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cinzel.variable} ${inter.variable} antialiased`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}

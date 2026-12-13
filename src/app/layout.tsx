import type { Metadata } from "next";
import { Anton, Inter, Space_Mono } from "next/font/google";
import type { ReactNode } from "react";
import DemoNotice from "@/components/DemoNotice";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Providers from "@/components/Providers";
import Ticker from "@/components/Ticker";
import "./globals.css";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" });
const spaceMono = Space_Mono({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-space-mono" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Chic Threads — SS26",
  description: "Heavyweight essentials and boxy silhouettes, cut to be worn hard, washed often and kept for years.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${anton.variable} ${spaceMono.variable} ${inter.variable}`}>
      <body>
        <Providers>
          <DemoNotice />
          <Ticker />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter } from 'next/font/google';
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollAnimations from "@/components/ScrollAnimations";
import MouseAura from "@/components/MouseAura";

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: "DOESTA | Profesyonel Yazılım & Otomasyon Ekosistemi",
  description: "Kurumsal ölçekli yazılım, mobil uygulama ve otomasyon çözümleri.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`dark ${inter.variable}`}>
      <body className="antialiased font-sans">
        <ScrollAnimations>
          <MouseAura />
          <Navbar />
          {children}
          <Footer />
        </ScrollAnimations>
      </body>
    </html>
  );
}


import React from "react";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Inter, Playfair_Display } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SecurityProvider from "@/components/SecurityProvider";
import { AuthProvider } from "@/providers/AuthProvider";

const inter = Inter({ 
  subsets: ["latin"], 
  variable: "--font-inter",
  display: 'swap' 
});

const playfair = Playfair_Display({ 
  subsets: ["latin"], 
  variable: "--font-playfair",
  style: ['normal', 'italic'],
  display: 'swap'
});

export const viewport: Viewport = {
  themeColor: '#050505',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    template: "%s | Shadi Gold Matrimony",
    default: "Shadi Gold | Premium Matrimony & Elite Matchmaking",
  },
  description: "Bangladesh's premier high-end matrimonial platform. Verified partners, secure data vault, and professional concierge matchmaking.",
  keywords: ["matrimony", "shadi gold", "premium shadi", "bengali wedding", "elite matchmaking", "verified profiles", "marriage media bangladesh"],
  authors: [{ name: "Shadi Gold Team" }],
  openGraph: {
    title: "Shadi Gold Premium Matrimony",
    description: "The most trusted name in elite matchmaking. Secure, verified, and sophisticated.",
    url: "https://shadigold.com",
    siteName: "Shadi Gold",
    locale: "en_BD",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({
  children,
}: React.PropsWithChildren) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="antialiased bg-[#0a0a0a] text-neutral-200">
        <AuthProvider>
          <SecurityProvider>
            <div className="min-h-screen flex flex-col">
              <Navbar />
              <main className="flex-grow">{children}</main>
              <Footer />
            </div>
          </SecurityProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

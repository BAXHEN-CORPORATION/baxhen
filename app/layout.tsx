import type { Metadata } from "next";
import { headers } from "next/headers";
import { languageHeader } from "@/lib/home-language";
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
  title: "Baxhen",
  icons: {
    icon: "/favicon-32.png",
    apple: "/favicon-apple-touch-180.png",
    other: { rel: "icon", url: "/favicon-android-192.png" },
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={(await headers()).get(languageHeader) === "pt" ? "pt" : "en"}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

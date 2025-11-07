import type { Metadata } from "next";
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
  title: "রিয়াদ কার্টেন লিড ক্যাম্পেইন প্ল্যান",
  description:
    "গুগল অ্যাডস ও গুগল মাই বিজনেসে ক্লিক থেকে কল বাড়ানোর জন্য রিয়াদভিত্তিক কার্টেন সার্ভিসের পূর্ণাঙ্গ কৌশল।",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

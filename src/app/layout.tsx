import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "M. Wahyu Heriyanto - Procurement & E-Procurement Specialist",
  description: "Professional portfolio showcasing procurement expertise, e-Procurement system development, and digital transformation achievements. 7+ years experience in strategic sourcing and vendor management.",
  keywords: ["Procurement", "E-Procurement", "Strategic Sourcing", "Vendor Management", "Supply Chain", "Digital Transformation", "Next.js", "React"],
  authors: [{ name: "M. Wahyu Heriyanto" }],
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  openGraph: {
    title: "M. Wahyu Heriyanto - Procurement Specialist",
    description: "Transforming procurement processes through digital innovation and strategic sourcing expertise",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "M. Wahyu Heriyanto - Procurement Specialist",
    description: "Transforming procurement processes through digital innovation and strategic sourcing expertise",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}

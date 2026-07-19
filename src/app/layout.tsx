import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Collierville Lawn Care | Professional Lawn Service in Collierville, TN",
  description:
    "We're a neighborhood lawn care service getting ready to launch in Collierville, Tennessee. Join our interest list to be the first to know when we start taking customers.",
  keywords: [
    "lawn care",
    "Collierville",
    "lawn mowing",
    "weed removal",
    "yard cleanup",
    "Tennessee lawn service",
  ],
  openGraph: {
    title: "Collierville Lawn Care",
    description:
      "Professional lawn care service coming soon to Collierville, TN.",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col antialiased">{children}</body>
    </html>
  );
}

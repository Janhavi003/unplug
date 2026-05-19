import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "Unplug — Digital Burnout Recovery",
    template: "%s | Unplug",
  },
  description:
    "Reset your relationship with technology. Track habits, breathe, and recover — without disconnecting completely.",
  keywords: ["digital wellness", "screen time", "burnout", "mindfulness"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
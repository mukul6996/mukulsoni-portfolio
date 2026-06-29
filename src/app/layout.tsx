import type { Metadata } from "next";
import { Syne, DM_Sans, JetBrains_Mono, Anton } from "next/font/google";
import { AppProvider } from "@/components/providers/AppProvider";
import "./globals.css";

const syne = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const anton = Anton({
  variable: "--font-footer",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Mukul — Frontend Developer & Creative Builder",
  description:
    "Premium digital experiences crafted with React, motion design, and cinematic storytelling. Frontend developer portfolio.",
  keywords: [
    "frontend developer",
    "react",
    "motion design",
    "portfolio",
    "creative developer",
  ],
  openGraph: {
    title: "Mukul — Creative Frontend Developer",
    description: "Crafting premium digital experiences",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${dmSans.variable} ${jetbrains.variable} ${anton.variable}`}
    >
      <body className="bg-[#050505] font-sans text-white antialiased">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}

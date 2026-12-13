import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import { MobileNav } from "./components/learn/MobileNav";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Duolingo - The world's best way to learn a language",
    template: "%s | Duolingo",
  },
  description:
    "Learn languages by playing a game. It's 100% free, fun, and scientifically proven to work.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${nunito.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-white text-[#3c3c3c]">
        {children}
        <MobileNav />
      </body>
    </html>
  );
}

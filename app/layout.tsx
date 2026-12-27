import type { Metadata } from "next";
import { Lato } from "next/font/google";
import "./globals.css";

const lato = Lato({ subsets: ["latin"], weight: ["300", "400", "700", "900"], variable: "--font-lato" });

export const metadata: Metadata = {
  title: "K&N Finance | Home, personal and business loan help",
  description: "K&N Finance helps you find a suitable home, personal, property, business, education or OD/CC loan.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={lato.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}

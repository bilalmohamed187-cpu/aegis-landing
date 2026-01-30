import type { Metadata } from "next";
import { Inter, Libre_Baskerville } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const libreBaskerville = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "AEGIS | Sovereign Intelligence",
  description: "The only air-gapped RFP automation suite. Runs locally. Connects to nothing.",
  keywords: ["defense tech", "RFP automation", "air-gapped", "CMMC", "ITAR", "government contracting"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${libreBaskerville.variable} font-sans antialiased bg-midnight text-stone`}>
        {children}
      </body>
    </html>
  );
}

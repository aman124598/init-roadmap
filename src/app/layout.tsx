import type { Metadata } from "next";
import { Space_Grotesk, Fraunces } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "StarterStack",
  description: "A beginner starter pack for development tools by domain",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <footer className="mx-auto w-full max-w-7xl px-5 pb-8 text-xs text-stone-600 sm:px-8">
          Download links point to official sources where possible. Always verify files before installation.
        </footer>
        <Analytics />
      </body>
    </html>
  );
}

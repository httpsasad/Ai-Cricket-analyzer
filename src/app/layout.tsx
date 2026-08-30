import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CricPulse — Sports Intelligence & Live Cricket Analytics Platform",
  description:
    "Real-time cricket match intelligence dashboard featuring live ball-by-ball scores, worm graphs, manhattan charts, scorecards, commentary, and NRR standings.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased min-h-screen bg-background text-foreground overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}

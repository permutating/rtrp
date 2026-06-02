import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MalCL — Continual Malware Classification with GAN-Based Generative Replay",
  description:
    "A research exposition of MalCL: achieving 72.0% mean accuracy across 11 continual learning tasks using conditional GAN replay — 17.5 percentage points above the AAAI 2025 paper target.",
  keywords: [
    "MalCL",
    "continual learning",
    "malware classification",
    "GAN",
    "generative replay",
    "catastrophic forgetting",
    "AAAI 2025",
    "conditional GAN",
  ],
  openGraph: {
    title: "MalCL — Continual Malware Classification",
    description: "72.0% mean accuracy on 100 malware classes across 11 tasks. +17.5pp above paper target.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>{children}</body>
    </html>
  );
}

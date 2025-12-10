import type { Metadata } from "next";
import { Inter, Lora, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  weight: ["400", "600", "700"],
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif-pro",
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: "Dexter | Home",
  description: "Dexter automatically redacts confidential information from PowerPoint slides so consulting teams can safely share case experience. Turn past work into searchable institutional knowledge.",
  keywords: ["PowerPoint redaction", "consulting knowledge management", "case experience sharing", "confidential information protection", "consulting tools"],
  authors: [{ name: "Dexter" }],
  icons: {
    icon: "/favicon.ico",
    other: {
      rel: "icon",
      url: "/favicon.svg",
      type: "image/svg+xml",
    },
  },
  openGraph: {
    title: "Dexter - Share Case Experience Without Sharing Client Secrets",
    description: "Automatically redact confidential information from PowerPoint slides. Turn past work into searchable institutional knowledge.",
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
      <body
        className={`${inter.variable} ${lora.variable} ${sourceSerif.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

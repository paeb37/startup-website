import type { Metadata } from "next";
import { Inter, Lora, Source_Serif_4 } from "next/font/google";
import Header from "@/components/Header";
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
  title: "Dexter | PowerPoint redaction",
  description: "Compare original and redacted PowerPoint slides from Dexter, a tool built for consultants.",
  authors: [{ name: "Dexter" }],
  icons: {
    icon: "/favicon.ico",
    other: {
      rel: "icon",
      url: "/favicon.svg",
      type: "image/svg+xml",
    },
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
        <Header />
        {children}
        <footer className="bg-gray-900 py-8 px-4 text-center text-sm leading-6 text-gray-300">
          <p>Dexter was discontinued in 2026. This site preserves the original demo.</p>
          <p>BD Labs, Inc., a Delaware C corporation</p>
        </footer>
      </body>
    </html>
  );
}

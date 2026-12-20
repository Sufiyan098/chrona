import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Chrona AI - Your Intelligent Memory OS",
  description: "Track, organize, and recall your digital life with AI-powered memory",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mako Key Mobile Detailing",
  description: "Premium mobile detailing brought directly to you.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
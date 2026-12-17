// src/app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "../components/smoothScroll";

export const metadata: Metadata = {
  title: "The Brewyard — 3D Coffee & Conservatory Experience",
  description: "Speciality coffee, cold brews, and conservatory vibes.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#FAF6F0] text-[#1E140E] antialiased selection:bg-[#D9A773]/30">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
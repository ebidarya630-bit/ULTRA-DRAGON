import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ULTRA DRAGON — Beyond Limits",
  description: "Beyond Gaming. Beyond Technology. Beyond Limits.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
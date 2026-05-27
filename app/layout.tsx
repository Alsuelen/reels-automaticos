import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Reels Automaticos",
  description: "SaaS para criar e publicar reels automaticos por nicho.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}

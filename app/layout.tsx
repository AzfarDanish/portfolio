import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Azfar — Build modern websites for Malaysian businesses",
  description:
    "I build fast, modern websites for Malaysian businesses. Next.js, TypeScript, Tailwind CSS. 9 projects shipped. Available for freelance.",
  openGraph: {
    title: "Azfar — Build modern websites for Malaysian businesses",
    description:
      "Fast, modern websites built with Next.js and TypeScript. Malaysian-based. 9 projects shipped.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}

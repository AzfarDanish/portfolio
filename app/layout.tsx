import type { Metadata } from "next";
import "@fontsource/anton";
import "@fontsource-variable/space-grotesk";
import "./globals.css";

export const metadata: Metadata = {
  title: "Azfar Danish — Software Builder",
  description:
    "Azfar Danish is a software builder based in Malaysia. He makes products across web, mobile, and macOS.",
  openGraph: {
    title: "Azfar Danish — Software Builder",
    description:
      "Software builder based in Malaysia. Projects across web, mobile, desktop, and AI.",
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

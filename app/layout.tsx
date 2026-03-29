import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Azfar — CS Undergraduate & Builder",
  description:
    "Computer Science undergraduate based in Malaysia. Building PeekText, GuardianTrace, and real software beyond academic contexts.",
  openGraph: {
    title: "Azfar — CS Undergraduate & Builder",
    description:
      "CS undergrad building production-quality software and AI systems in Malaysia.",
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
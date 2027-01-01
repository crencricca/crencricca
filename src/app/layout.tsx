import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { resume } from "@/data/resume";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(resume.links.site),
  title: `${resume.name} Portfolio`,
  description: `${resume.tagline} ${resume.bio}`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>{children}</body>
    </html>
  );
}

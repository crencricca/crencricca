import type { Metadata } from "next";

// Personal page: reachable by link, kept out of search results
export const metadata: Metadata = {
  title: "Chores",
  description: "A personal chores list.",
  robots: { index: false },
};

export default function ChoresLayout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Baxhen — Gamified Sales Experiences",
  robots: { index: false, follow: true },
};

export default function InvestigationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cute Dog Breed Vote",
  description:
    "Vote for the cutest dog breed and follow this week's interactive leaderboard."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

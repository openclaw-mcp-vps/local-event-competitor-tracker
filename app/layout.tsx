import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Local Event Competitor Tracker",
  description: "Track competitor events in your area. Monitor local competitor events, pricing, and marketing to plan better events."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c176be4b-4379-4693-877b-3e849af888ca"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}

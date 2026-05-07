import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KPI Dashboard Generator — Investor-Ready Dashboards for Startups",
  description: "Auto-generate investor-ready KPI dashboards from your data sources. Connect Google Sheets, Stripe, and analytics APIs. Export to PDF in minutes."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="5c1d7836-0e64-4366-af2a-8dcdf37c5a0b"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jolric — Enterprise Technology Solutions",
  description:
    "Kenya's premier provider of ERP, accounting software, and cybersecurity solutions. Tally ERP, Accolyst, atACC, Energize ERP, FortiClient EMS & dockFlow.",
  keywords: "Tally ERP Kenya, FortiClient EMS, Accolyst, Jolric, cybersecurity Kenya, ERP solutions Nairobi",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="noise-bg">{children}</body>
    </html>
  );
}
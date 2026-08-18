import type { Metadata } from "next";
import { FunnelProvider } from "@/lib/funnel-store";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Gate — by 33Buddhas",
  description: "Ein psychometrisches Instrument zur Selbsteinordnung. Kein Wellness-Produkt.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@600;700;800&family=Space+Grotesk:wght@400;500;700&family=IBM+Plex+Mono:wght@400;500&display=swap"
        />
      </head>
      <body className="bg-ink text-paper antialiased">
        <FunnelProvider>{children}</FunnelProvider>
      </body>
    </html>
  );
}

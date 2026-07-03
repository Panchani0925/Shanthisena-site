import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// NOTE: We use a local/CSS font-stack fallback (set in globals.css) instead
// of next/font/google here, because some build environments (like sandboxes
// without internet access) cannot reach fonts.googleapis.com at build time.
// If you have internet access when building, you can swap this back to:
//
//   import { Fraunces, Inter } from "next/font/google";
//   const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], weight: ["400","500","600","700"] });
//   const inter = Inter({ variable: "--font-inter", subsets: ["latin"], weight: ["400","500","600","700"] });
//
// ...and add `${fraunces.variable} ${inter.variable}` back to the html className below.

export const metadata: Metadata = {
  title: "Shanthi Sena | Sarvodaya Peace Brigade",
  description:
    "Sarvodaya Shanthi Sena Sansadaya — a countrywide youth force of over 100,000 members dedicated to peace building and community development in Sri Lanka.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-cream text-charcoal">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

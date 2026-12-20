import localFont from "next/font/local";
import "./globals.css";
import { cn } from "@/lib/utils";
import { defaultMetadata, medicalBusinessJsonLd, websiteJsonLd, jsonLdProps } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileStickyBar from "@/components/MobileStickyBar";
import Maintenance from "@/components/Maintenance";

// Fonts are self-hosted (app/fonts, Latin subset of the Fontsource variable
// builds, SIL OFL 1.1) so builds never depend on reaching Google Fonts.
const inter = localFont({
  src: "./fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-sans",
});

const fraunces = localFont({
  src: "./fonts/fraunces-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin-wght-normal.woff2",
  weight: "100 800",
  variable: "--font-mono",
  display: "swap",
  preload: false, // only used for a payment ID and the maintenance notice
});

export const metadata = defaultMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full antialiased",
        inter.variable,
        fraunces.variable,
        jetbrainsMono.variable
      )}
      suppressHydrationWarning
    >
      <head>
        <script {...jsonLdProps(medicalBusinessJsonLd)} />
        <script {...jsonLdProps(websiteJsonLd)} />
      </head>
      <body
        className="min-h-full flex flex-col bg-background text-foreground font-sans pb-16 md:pb-0"
        suppressHydrationWarning
      >
        {/* Site temporarily replaced with a maintenance notice. Restore the block below to bring the site back. */}
        {/* <Maintenance /> */}
        
        <Navbar />
        <main className="flex-grow flex flex-col overflow-x-hidden">
          {children}
        </main>
        <Footer />
        <MobileStickyBar />
       
      </body>
    </html>
  );
}

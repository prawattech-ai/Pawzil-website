import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import MetaPixel from "@/components/MetaPixel";
import ShopifyProvider from "@/components/ShopifyProvider";
import CustomCursor from "@/components/CustomCursor";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Manifest Pets | Own Their Comfort First.",
  description: "High-end pet items. It starts in their bed.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bebas.variable} ${inter.variable}`}>
      <head>
        <Script src="https://cdn.shopify.com/storefront/web-components.js" strategy="beforeInteractive" />
      </head>
      <body className="antialiased min-h-screen selection:bg-brand-red selection:text-white relative">
        <MetaPixel />
        
        {/* Grain Noise Texture */}
        <div className="pointer-events-none fixed inset-0 z-50 opacity-40 mix-blend-overlay">
          <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
            <filter id="noiseFilter">
              <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch"/>
            </filter>
            <rect width="100%" height="100%" filter="url(#noiseFilter)"/>
          </svg>
        </div>
        
        <CustomCursor />
        
        <ShopifyProvider>
          {children}
        </ShopifyProvider>
      </body>
    </html>
  );
}

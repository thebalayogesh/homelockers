import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Header from "@/components/Header";
// import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { client } from "@/sanity/client";
import "./globals.css";
import { headerQuery } from "@/lib/sanity/queries";

const inter = Inter({ subsets: ["latin"], display: "swap" });

// 1. Fetching Global Data (Header Settings)
async function getHeaderData() {
  const query = await headerQuery;
  return await client.fetch(query, { next: { revalidate: 3600 } });
}

export const metadata: Metadata = {
  title: {
    default: "Secure Home Solutions | Godrej Smart Locks & Lockers Chennai",
    template: "%s | Secure Home Solutions",
  },
  description: "Authorized Godrej dealer in Chennai. Providing high-security digital locks, lockers, and safes with instant local delivery.",
  metadataBase: new URL("https://homelockers.in"),
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const headerData = await getHeaderData();

  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased text-gray-900`}>
        {/* Pass Sanity data directly to the Client Header */}
        <Header data={headerData} />
        
        <main className="min-h-screen">
          {children}
        </main>

        <Footer />
        
        {/* Global Local Business Schema (Chennai Focus) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "Secure Home Solutions",
              "image": "https://homelockers.in/logo.png",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Door No. 103, Pammal Main Road",
                "addressLocality": "Chennai",
                "postalCode": "600075",
                "addressRegion": "TN",
                "addressCountry": "IN"
              },
              "telephone": "+917550084414",
              "url": "https://homelockers.in"
            }),
          }}
        />
      </body>
    </html>
  );
}
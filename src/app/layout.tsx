import type { Metadata } from "next";
import "./globals.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: "Prasad Mhaske: Performance Marketer | Paid Ads, ABM, SEO & GEO",
  description:
    "Performance Marketer with 8+ years across B2B SaaS and agency consulting. Scaled LinkedIn Ads (TOFU–MOFU–BOFU) to ₹500K/mo across PatSeer (₹300K/mo) and ip8.patseer.com (₹200K/mo), +56% qualified leads, +200% traffic.",
  icons: {
    icon: [
      { url: `${basePath}/favicon.svg`, type: "image/svg+xml" },
      { url: `${basePath}/favicon.ico`, sizes: "any" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Archivo:ital,wght@0,400;0,500;0,600;0,700;0,900;1,400;1,600&family=IBM+Plex+Mono:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#e4e4e0] text-[#0c0c0c] selection:bg-[#ffed00] selection:text-[#0c0c0c]">
        {children}
      </body>
    </html>
  );
}

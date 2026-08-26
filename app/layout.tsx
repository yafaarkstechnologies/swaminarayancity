import type { Metadata, Viewport } from "next";
import { Cinzel, Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

export const viewport: Viewport = {
  themeColor: "#04070a",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://swaminarayan-city.com"),
  title: "Swaminarayan City - Tower Calista, Dombivli West | 1, 2 & 3 BHK Luxury Residences",
  description:
    "Discover Tower Calista at Swaminarayan City, a 100-acre integrated township in Dombivli West offering 1, 2 & 3 BHK luxury residences starting at Rs. 44.99 Lacs*.",
  keywords: [
    "Swaminarayan City",
    "Tower Calista",
    "Dombivli West",
    "1 BHK in Dombivli",
    "2 BHK in Dombivli",
    "3 BHK in Dombivli",
    "Luxury Apartments Dombivli",
    "Township in Dombivli",
  ],
  authors: [{ name: "Swaminarayan City" }],
  icons: {
    icon: "/favicon.ico",
    apple: "/logo.png",
  },
  openGraph: {
    title: "Swaminarayan City - Tower Calista, Dombivli West",
    description:
      "1, 2 & 3 BHK Luxury Residences starting at Rs. 44.99 Lacs* in a 100-Acre Integrated Township.",
    images: [
      {
        url: "/neew hero.png",
        width: 1200,
        height: 630,
        alt: "Swaminarayan City Tower Calista",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${cinzel.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}

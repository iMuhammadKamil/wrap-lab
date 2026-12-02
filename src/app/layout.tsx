import type { Metadata } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: "OrderHub — Fresh Food & Custom Restaurant Storefronts",
  description:
    "OrderHub is a multi-tenant ordering platform. Browse local restaurants, customize your meal, and order online for fast delivery.",
  keywords: [
    "OrderHub",
    "food delivery",
    "order online",
    "restaurant",
    "multi-tenant ordering",
  ],
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🍽️</text></svg>",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#1A1412" />
        <meta name="msapplication-navbutton-color" content="#1A1412" />
        <meta name="apple-mobile-web-app-status-bar-style" content="#1A1412" />
      </head>
      <body className={`${plusJakarta.variable} ${bricolage.variable} font-sans antialiased`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}

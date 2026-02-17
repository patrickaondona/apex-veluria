import type { Metadata } from "next";
import { Cinzel, Public_Sans } from "next/font/google";
import "./globals.css";

const publicSans = Public_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

const cinzel = Cinzel({
  variable: "--font-heading",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Apex Veluria | Facility Management",
  description:
    "Building legacies of luxury and unmatched precision in facility management.",
  icons: {
    icon: "/images/brand-logo.jpeg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${publicSans.variable} ${cinzel.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}

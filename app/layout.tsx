import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { SunriseSidebar } from "@/components/navigation/SunriseSidebar";
import { barlowCondensed, manrope, playfair } from "./fonts";
import "./globals.scss";

export const metadata: Metadata = {
  title: {
    default: "Sun Valley Medical Weight Loss",
    template: "%s | Sun Valley Medical Weight Loss",
  },
  description:
    "Personalized medical weight management with licensed healthcare providers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-US"
      className={`${playfair.variable} ${manrope.variable} ${barlowCondensed.variable}`}
    >
      <body>
        <SunriseSidebar />
        {children}
        <Footer />
      </body>
    </html>
  );
}

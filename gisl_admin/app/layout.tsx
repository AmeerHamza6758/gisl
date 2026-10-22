import type { Metadata } from "next";
import { Chivo, Montserrat } from "next/font/google";
import Toaster from "@/components/ui/Toaster";
import "./globals.css";

const chivo = Chivo({
  variable: "--font-chivo",
  subsets: ["latin"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "GISL Admin Portal",
  description: "Global Institute for Sustainable Leadership - Administration Portal",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${chivo.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F4F6FA] text-[#1A1A1A]">
        <Toaster />
        {children}
      </body>
    </html>
  );
}

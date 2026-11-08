import type { Metadata } from "next";
import { Chivo, Montserrat } from "next/font/google";
import Toaster from "@/components/common/Toaster";
import GlobalLoaderHost from "@/components/ui/GlobalLoaderHost";
import ConfirmDialogHost from "@/components/ui/ConfirmDialogHost";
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
  robots: { index: false, follow: false },
  icons: {
    icon: "/icons/favicon.svg",
    shortcut: "/icons/favicon.svg",
    apple: "/icons/favicon.svg",
  },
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
        <GlobalLoaderHost />
        <ConfirmDialogHost />
        <Toaster />
        {children}
      </body>
    </html>
  );
}


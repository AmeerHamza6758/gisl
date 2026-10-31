import { Suspense } from "react";
import type { Metadata } from "next";
import { Chivo, Montserrat, David_Libre } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Toaster from "./components/ui/Toaster";
import GlobalLoaderHost from "./components/ui/GlobalLoaderHost";
import HashScrollEffects from "./components/HashScrollEffects";
import ScrollToTop from "./components/ScrollToTop";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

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

const davidLibre = David_Libre({
  variable: "--font-david-libre",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "GISL",
  description: "GISL — Official Website",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"  data-scroll-behavior="smooth"
      className={`${chivo.variable} ${montserrat.variable} ${davidLibre.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <GlobalLoaderHost />
        <Toaster />
        <Suspense fallback={null}>
          <HashScrollEffects />
        </Suspense>
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}


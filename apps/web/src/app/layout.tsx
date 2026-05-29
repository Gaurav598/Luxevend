import type { Metadata } from "next";
import { Poppins, Source_Serif_4 } from "next/font/google";
import { Navbar } from "../components/Navbar";
import { CartSidebar } from "../components/CartSidebar";
import { AIChatbot } from "../components/AIChatbot";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: "LuxeVend | Luxury Shopping Reimagined",
  description: "AI-powered shopping experience designed for modern consumers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${sourceSerif.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
        <CartSidebar />
        <AIChatbot />
      </body>
    </html>
  );
}

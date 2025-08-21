import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { cn } from "@/lib/utils";
import { Inter, Source_Code_Pro } from "next/font/google";
import Navbar from "@/components/landing/navbar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const sourceCodePro = Source_Code_Pro({
  subsets: ["latin"],
  variable: "--font-source-code-pro",
});

export const metadata: Metadata = {
  title: "Delta 7.0 – Complete MERN Stack by Apna College (₹399)",
  description: "Build real-world MERN projects & crack your dream job. Limited-time ₹399.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" style={{ scrollBehavior: 'smooth' }}>
      <body
        className={cn(
          "min-h-screen bg-background font-body antialiased",
          inter.variable,
          sourceCodePro.variable
        )}
      >
        <Navbar />
        {children}
        <Toaster />
      </body>
    </html>
  );
}

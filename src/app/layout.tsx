import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lumina IVF - Your Journey to Parenthood Starts Here",
  description: "Experience world-class fertility treatments with a compassionate touch.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block" />
      </head>
      <body
        className={`${inter.variable} font-display bg-background-light text-[#0d1b1b] dark:bg-background-dark dark:text-white antialiased transition-colors duration-300`}
      >
        {children}
      </body>
    </html>
  );
}

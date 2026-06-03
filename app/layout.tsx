import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import { ModalProvider } from "@/components/Providers";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Creative Portfolio | Visual Artist & Designer",
  description: "Modern, immersive portfolio showcase built with Next.js, Framer Motion and R3F.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`} suppressHydrationWarning>
      <body className="antialiased font-sans">
        <ModalProvider>
          <div className="grain" />
          <CustomCursor />
          {children}
        </ModalProvider>
      </body>

    </html>
  );
}




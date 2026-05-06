import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { StoreHeader } from "@/components/StoreHeader";
import { StoreFooter } from "@/components/StoreFooter";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TrigoolOne",
  description: "Catálogo TrigoolOne",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-black text-zinc-50">
        <StoreHeader />
        <div className="flex min-h-full flex-col">
          {children}
          <StoreFooter />
        </div>
      </body>
    </html>
  );
}

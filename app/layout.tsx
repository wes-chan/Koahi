import type { Metadata } from "next";
import { Nunito_Sans } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const Nunito = Nunito_Sans({ subsets: ["latin"], variable: "--font-sans" });


export const metadata: Metadata = {
  title: "Koahi",
  description:
    "Track missing cards in your Pokemon TCG master set, and get alerted",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
 
        "font-sans",
        Nunito.variable,
      )}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

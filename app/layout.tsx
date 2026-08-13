import type { Metadata } from "next";
import { Inter, Syne } from "next/font/google";
import "../app/globals.css";
import SmoothScroll from "../components/Client/smooth-scroll-provider";
// import { ThemeProvider } from "../providers/language-provider";
// import { Preloader } from "@/components/layout/preloader";
// import Navbar from "@/components/layout/navbar";

const syne = Syne({ subsets: ["latin"], variable: "--font-syne" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Nashra's Portfolio",
  description: "Creative Developer Portfolio",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <html lang="en" suppressHydrationWarning >
      <body className={`${inter.variable} ${syne.variable} font-sans bg-background text-foreground antialiased`}>
        
          
            
            {/* <Preloader /> */}
            <SmoothScroll>
              {/* <Navbar /> */}
              {children}
            </SmoothScroll>
          
        
      </body>
    </html>
  );
}
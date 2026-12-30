import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import Footer from "@/components/Footer";
import Navbar from "@/components/navbar/Navbar";
import { ThemeProvider } from "next-themes";
import { Toaster } from "@/components/ui/sonner";
import HemoAssistant from "@/components/chatbot/HemoAssistant";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hemo — Emergency Blood Donation Network",
  description:
    "Connect with verified blood donors, post urgent blood requests, and save lives across Bangladesh in real time.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", geistSans.variable, geistMono.variable, "font-sans", inter.variable)}
    >
      <body className="min-h-full flex flex-col">
        
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >

        <Navbar />
          <main>{children}</main>
            <HemoAssistant />

          <Footer />
        </ThemeProvider>
        <Toaster />
      </body>
    </html>
  );
}

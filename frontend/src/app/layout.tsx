import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AIAssistant from "@/components/AIAssistant";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PSG College of Arts and Science | Empowering Excellence Since 1947",
  description: "One of India's Premier Autonomous Institutions. Providing world-class higher education in Arts, Science, Commerce, and Computer Application. NAAC A++ Accredited. Coimbatore, India.",
  keywords: ["PSG College", "PSGCAS", "Coimbatore College", "Autonomous College Admissions", "Arts and Science Coimbatore"],
  authors: [{ name: "PSG College of Arts and Science" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-neutral-bg text-dark-navy">
        {/* Global Navigation Header */}
        <Navbar />
        
        {/* Main Content Area */}
        <main className="flex-grow flex flex-col">
          {children}
        </main>
        
        {/* Floating AI Chatbot Assistant */}
        <AIAssistant />

        {/* Global Footer */}
        <Footer />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import "./globals.css";
import { DemoProvider } from "@/context/DemoContext";
import { Toast } from "@/components/Toast";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  style: ["italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "TenderFlow | AI-Powered Tender & Proposal Response Platform",
  description:
    "TenderFlow helps enterprise sales, RevOps & compliance teams respond to RFPs and tenders in minutes. Win more deals with AI-powered automation.",
  keywords: "RFP automation, tender management, proposal generation, AI sales, RevOps",
  openGraph: {
    title: "TenderFlow | Win More Tenders with AI",
    description: "Respond to tenders & proposals in minutes. Win more deals.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${lora.variable}`}>
      <body className="font-[var(--font-inter)] text-[#2d2d2d] bg-white antialiased">
        <DemoProvider>
          {children}
          <Toast />
        </DemoProvider>
      </body>
    </html>
  );
}

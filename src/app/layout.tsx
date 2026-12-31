import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shahzaib Iqbal Bhatti — Senior iOS Engineer | Swift | SwiftUI | United Kingdom",
  description: "Senior Software Engineer specialising in iOS, Swift, and SwiftUI. 11+ years shipping production mobile apps at Capital One (6M+ customers), Careem, and P&G. Expert in Swift Testing, legacy modernisation, and SDK development. Open to Senior roles in the UK or remote.",
  openGraph: {
    title: "Shahzaib Iqbal Bhatti — Senior iOS Engineer | Swift | Mobile",
    description: "Senior Software Engineer based in the United Kingdom. Shipping production iOS apps in Swift and SwiftUI at Capital One (6M+ customers), Careem, and P&G. Open to Senior iOS / Mobile Engineer roles.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col overflow-x-hidden overflow-y-scroll snap-y snap-mandatory">
        {children}
      </body>
    </html>
  );
}
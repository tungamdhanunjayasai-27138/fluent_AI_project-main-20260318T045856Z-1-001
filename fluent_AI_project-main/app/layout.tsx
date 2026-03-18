import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "./components/Sidebar";
import BackButton from "./components/BackButton";
import ErrorBoundary from "../components/ErrorBoundary";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Speech Practice App",
  description: "AI-powered speaking and interview practice",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased flex`}>
        <ErrorBoundary>
          <Sidebar />

          <main className="flex-1 p-6 relative">
            <BackButton />

            <div className="pt-12">{children}</div>
          </main>
        </ErrorBoundary>
      </body>
    </html>
  );
}

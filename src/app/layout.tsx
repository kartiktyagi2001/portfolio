import type { Metadata, Viewport } from "next";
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

// phone browser bars, scrollbars and overscroll match the page
export const viewport: Viewport = { themeColor: "#090a0a", colorScheme: "dark" };

export const metadata: Metadata = {
  title: "Kartik Tyagi",
  description: "Full-stack developer specializing in backend-heavy web applications. Open to freelance and full-time opportunities.",
  openGraph: {
    title: "Kartik Tyagi",
    description: "Full-stack developer specializing in backend-heavy web applications.",
    url: "https://www.kartik.pro",
    siteName: "Kartik Tyagi",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Kartik Tyagi",
    description: "Full-stack developer specializing in backend-heavy web applications.",
    creator: "@arcbitbit",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-pt-16">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans bg-background text-foreground`}>
        <div className="py-6 px-[clamp(1rem,4vw,4rem)] max-w-4xl mx-auto xl:py-16">
          {children}
        </div>
      </body>
    </html>
  )
}

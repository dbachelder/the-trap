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
  title: "The Trap - OpenClaw Dashboard",
  description: "Dashboard for OpenClaw sessions and monitoring",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background min-h-screen`}
      >
        <div className="flex flex-col min-h-screen">
          <header className="border-b bg-card px-6 py-4">
            <div className="flex items-center justify-between max-w-7xl mx-auto">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-sm">T</span>
                </div>
                <h1 className="text-xl font-semibold">The Trap</h1>
              </div>
              <nav className="flex items-center gap-4">
                <a href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Dashboard
                </a>
                <a href="/sessions" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Sessions
                </a>
              </nav>
            </div>
          </header>
          <main className="flex-1">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Hemanth Sai Ganesh | Flutter Developer & Mobile Architect",
  description: "Production-ready Flutter apps used by thousands. 15+ apps published, 2.9+ years experience in mobile development, real-time systems, and deployment.",
  keywords: ["Flutter Developer", "Mobile Developer", "App Development", "React Developer", "Firebase", "WebRTC"],
  authors: [{ name: "Marisetti Hemanth Sai Ganesh" }],
  openGraph: {
    title: "Hemanth Sai Ganesh | Flutter Developer & Mobile Architect",
    description: "Production-ready Flutter apps used by thousands. 15+ apps published, 2.9+ years experience.",
    url: "https://hemanthsaiganesh.dev",
    siteName: "Hemanth Sai Ganesh Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hemanth Sai Ganesh | Flutter Developer",
    description: "Production-ready Flutter apps used by thousands",
    creator: "@HSai517",
  },
  viewport: "width=device-width, initial-scale=1",
  themeColor: "#0B0F1A",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased bg-bg-primary text-text-primary" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

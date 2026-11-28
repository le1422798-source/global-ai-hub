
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
  metadataBase: new URL("https://global-ai-hub-puce.vercel.app"),

  verification: {
    google: "3GIha_l0zA1YAMviwoSnN-pZUSY_go4bxJ899_K91lI",
  },

  title: {
    default: "Global AI Hub | Discover the Best AI Tools",
    template: "%s | Global AI Hub",
  },
  description:
    "Discover the best AI tools, explore useful AI resources, read expert guides, and boost your productivity with Global AI Hub.",
  applicationName: "Global AI Hub",
  keywords: [
    "AI tools",
    "best AI tools",
    "artificial intelligence",
    "AI productivity tools",
    "AI resources",
    "AI guides",
  ],
  openGraph: {
    type: "website",
    siteName: "Global AI Hub",
    title: "Global AI Hub | Discover the Best AI Tools",
    description:
      "Explore AI tools, useful resources, and guides to improve your productivity.",
    images: [
      {
        url: "/og-image.png",
        width: 1640,
        height: 924,
        alt: "Global AI Hub - AI Tools and Resources",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Global AI Hub | Discover the Best AI Tools",
    description:
      "Explore AI tools, useful resources, and guides to improve your productivity.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

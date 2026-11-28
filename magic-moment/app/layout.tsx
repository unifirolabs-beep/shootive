import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "Shootive | Premium Video Production & Creative Agency",
  description:
    "We capture emotions, create cinematic experiences and transform business ideas into powerful visual stories. From personal celebrations to professional brand campaigns, we bring your vision to life through creativity and storytelling.",
  keywords: [
    "Shootive",
    "video production",
    "cinematic videography",
    "brand campaigns",
    "business videos",
    "social media reels",
    "creative agency",
    "digital marketing",
    "professional videography",
  ],
  openGraph: {
    title: "Shootive – Creativity in Every Frame",
    description:
      "Every Moment Has a Story. We Make It Extraordinary. Cinematic creative agency.",
    type: "website",
    locale: "en_IN",
    siteName: "Shootive",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shootive – Creativity in Every Frame",
    description:
      "Every Moment Has a Story. We Make It Extraordinary.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col font-body selection:bg-[#FF7A00]/30 selection:text-white transition-colors duration-300">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

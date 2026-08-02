import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Akshat Omar | Full Stack Developer & AI Enthusiast",
  description:
    "Portfolio of Akshat Omar — B.Tech CSE student, Full Stack Developer specializing in Next.js, React, Node.js, and AI/ML. Building scalable web applications and solving real-world problems.",
  keywords: [
    "Akshat Omar",
    "Full Stack Developer",
    "Software Engineer",
    "Next.js",
    "React",
    "TypeScript",
    "Portfolio",
    "AI",
    "Machine Learning",
  ],
  authors: [{ name: "Akshat Omar" }],
  creator: "Akshat Omar",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://akshatomar.dev",
    title: "Akshat Omar | Full Stack Developer & AI Enthusiast",
    description:
      "Portfolio of Akshat Omar — Full Stack Developer specializing in Next.js, React, and AI. Building scalable web applications.",
    siteName: "Akshat Omar Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Akshat Omar | Full Stack Developer",
    description:
      "Full Stack Developer building scalable web apps with Next.js, React & Node.js. Exploring AI & ML.",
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
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}

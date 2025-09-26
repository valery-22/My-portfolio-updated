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
  title: "Valery Hoyos | Software Engineer Portfolio",
  description:
    "Official website of Valery Hoyos. Software engineer specializing in web development, AI, and tech solutions. Discover projects and experience.",
  keywords: [
    "Valery Hoyos",
    "Software Engineer",
    "Portfolio",
    "AI Developer",
    "Web Developer",
  ],
  authors: [{ name: "Valery Hoyos" }],
  icons: {
    icon: "/favicon.svg.ico",
  },
  openGraph: {
    title: "Valery Hoyos | Software Engineer Portfolio",
    description:
      "Discover the projects and experience of Valery Hoyos, software engineer.",
    url: "https://valeryhoyos.com",
    siteName: "Valery Hoyos",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Valery Hoyos | Software Engineer Portfolio",
    description:
      "Explore projects and career highlights of Valery Hoyos.",
  },
  metadataBase: new URL("https://valeryhoyos.com"), // change if your domain is different
  alternates: {
    canonical: "https://valeryhoyos.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}


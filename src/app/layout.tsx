import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dileep Kumar Reddy | Software Engineer Portfolio",
  description:
    "Software Engineer Aspirant (B.Tech CSE 2027, CGPA 9.1). Full-stack developer building Next.js/Node.js SaaS systems, local AI tools, ML web apps, and Java DSA solutions.",
  keywords: [
    "Dileep Kumar Reddy",
    "Software Engineer",
    "Full-Stack Developer",
    "Java Developer",
    "Next.js",
    "Python",
    "B.Tech CSE 2027",
  ],
  openGraph: {
    title: "Dileep Kumar Reddy — Software Engineer Portfolio",
    description:
      "B.Tech CSE '27 (9.1 CGPA) | Full-Stack Development, Java DSA, and Applied AI/ML Engineering.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dileep Kumar Reddy — Software Engineer Portfolio",
    description:
      "Full-stack engineering projects (NEXORA AI, JARVIS AI, Personal Growth System, Java DSA) verified with GitHub Actions CI.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-[#08101e] text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}

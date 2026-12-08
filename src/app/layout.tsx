import type { Metadata } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

const code = JetBrains_Mono({
  variable: "--font-code",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jovan Dave · Offensive Security",
  openGraph: {
    title: "Jovan Dave · Offensive Security",
    description: "BINUS cybersecurity student focused on penetration testing and red teaming. CRTA certified.",
    type: "website",
  },
  description:
    "Portfolio of Jovan Dave, a BINUS cybersecurity student focused on penetration testing and red teaming. CRTA certified.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${code.variable} antialiased`}>
      <body className="relative min-h-screen font-sans">{children}</body>
    </html>
  );
}

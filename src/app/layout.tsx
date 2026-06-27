import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SaaS Starter — Launch Your AI-Powered SaaS in Days",
  description: "Production-ready Next.js boilerplate with authentication, Stripe payments, and AI integration. Everything you need to launch your SaaS.",
  keywords: "SaaS, Next.js, boilerplate, starter kit, AI, Stripe, authentication",
  openGraph: {
    title: "SaaS Starter — Launch Your SaaS in Days",
    description: "Production-ready Next.js boilerplate with auth, payments, and AI.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

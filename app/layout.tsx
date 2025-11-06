import "./globals.css";
import type { Metadata } from "next";
import { Providers } from "./providers";
import Navbar from "./components/navbar";

// ✅ Import Orbitron
import "@fontsource/orbitron/400.css";
import "@fontsource/orbitron/700.css";

export const metadata: Metadata = {
  title: "AI Powered Fish Disease Detector",
  description: "AI-powered fish health detection app",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-orbitron bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100 transition-colors duration-300">
        <Providers>
          <Navbar />
          <main>{children}</main>
        </Providers>
      </body>
    </html>
  );
}

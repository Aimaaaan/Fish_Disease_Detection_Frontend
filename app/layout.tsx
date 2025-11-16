import "./globals.css";
import type { Metadata } from "next";
import { Providers } from "./providers";
import BackgroundWrapper from "./components/BackgroundWrapper";
import NavWrapper from "./components/NavWrapper";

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
      <body className="font-orbitron text-gray-100 transition-colors duration-300">
        <Providers>
          <BackgroundWrapper background="mesh">
            <NavWrapper />
            <main>{children}</main>
          </BackgroundWrapper>
        </Providers>
      </body>
    </html>
  );
}

"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <nav className="flex justify-between items-center w-full px-8 py-4 bg-black dark:bg-transparent shadow-md sticky top-0 z-50 transition-colors duration-300">
      <Link href="/" className="text-2xl font-bold text-white dark:text-white">
        🐟 AI Fish Disease Detector
      </Link>

      <div className="flex gap-6 items-center text-gray-700 dark:text-white">
        <Link href="/">Home</Link>
        <Link href="/About">About</Link>
        <Link href="/upload">Upload</Link>
        
      </div>
    </nav>
  );
}

"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { useSession, signIn, signOut } from "next-auth/react";

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const { data: session, status } = useSession();

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/40 backdrop-blur-md border-b border-white/10 shadow-lg transition-all duration-300">
      <div className="flex justify-between items-center max-w-7xl mx-auto px-8 py-4 text-white">
        {/* Logo / Title */}
        <Link href="/" className="text-2xl font-bold font-orbitron flex items-center gap-2">
          🐟 AI Fish Disease Detector
        </Link>

        {/* Navigation Links */}
        <div className="flex gap-6 items-center text-sm md:text-base">
          <Link href="/" className="hover:text-blue-400 transition-colors">Home</Link>
          <Link href="/About" className="hover:text-blue-400 transition-colors">About</Link>
          <Link href="/upload" className="hover:text-blue-400 transition-colors">Upload</Link>

          {/* Auth Section */}
          {status === "loading" ? (
            <span className="text-gray-400 text-sm">Loading...</span>
          ) : session ? (
            <div className="flex items-center gap-3">
              {/* Profile Image */}
              {session.user?.image && (
                <img
                  src={session.user.image}
                  alt="Profile"
                  className="w-8 h-8 rounded-full border border-white/30"
                />
              )}
              <span className="hidden sm:block text-sm text-gray-200">
                {session.user?.name?.split(" ")[0] || session.user?.email}
              </span>
              <button
                onClick={() => signOut()}
                className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-white text-sm font-semibold transition-all"
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              onClick={() => signIn("google")}
              className="bg-blue-500 hover:bg-blue-600 px-4 py-1 rounded text-white text-sm font-semibold transition-all"
            >
              Login
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

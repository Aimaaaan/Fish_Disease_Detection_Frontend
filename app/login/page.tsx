"use client";

import Lottie from "lottie-react";
import fishAnimation from "@/public/animations/fish-jumping.json";
import { signIn, useSession } from "next-auth/react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const { data: session } = useSession();
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-white px-4">

      {/* Background */}
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/fish-bg.jpg')" }}
      />

      {/* Overlay */}
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" />

      {/* Glass Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl rounded-3xl p-10 text-center max-w-md w-full relative z-10"
      >
        {/* 🔥 Fish Animation INSIDE the card */}
        <Lottie
          animationData={fishAnimation}
          loop={true}
          className="w-56 h-56 mx-auto mb-4 drop-shadow-lg"
        />

        {/* Title */}
        <h1 className="text-4xl font-orbitron mb-4">Welcome Back</h1>
        <p className="text-gray-300 mb-6">
          Sign in to access your AI-powered Fish Disease Detector
        </p>

        {/* 🔹 If NOT logged in */}
        {!session ? (
          <button
            onClick={() => signIn("google")}
            className="flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-full text-white font-semibold w-full transition-all"
          >
            <img
              src="/google-icon.svg"
              alt="Google"
              className="w-5 h-5 bg-white rounded-full p-0.5"
            />
            Sign in with Google
          </button>
        ) : (
          /* 🔹 If logged in */
          <motion.div
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <p className="mb-6 text-gray-200 text-sm">
              Signed in as{" "}
              <span className="font-semibold">{session?.user?.email}</span>
            </p>
            <button
              onClick={() => router.push("/")}
              className="bg-gradient-to-r from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700 px-8 py-3 rounded-full text-white font-semibold text-lg shadow-lg transition-all duration-300 hover:scale-105"
            >
              🚀 Let’s Get Started
            </button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}

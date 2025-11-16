"use client";

import Link from "next/link";

export default function Home() {
  return (
    <main className="relative min-h-screen text-white">

      {/* Background image */}
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/fish-bg.jpg')" }}
      />

      {/* Dark overlay */}
      <div className="fixed inset-0 bg-white/500" />

      {/* Page Content */}
      <div className="relative z-10 space-y-16 pb-20">

        {/* Hero Section */}
        <section className="py-32 text-center w-full bg-transparent backdrop-blur-sm">
          <h1 className="text-5xl md:text-5xl font-orbitron mb-4 leading-tight">
            AI-Powered Fish Disease Detection for Aquaculture
          </h1>
          <h3 className="text-xl md:text-2xl text-blue-400 font-medium mb-3">
            For Smarter, Healthier Aquaculture
          </h3>
         <p className="py-5 text-center text-gray-300 max-w-3xl mx-auto mb-8">
  🎣 Transform your aquaculture operations with the unparalleled precision of instant AI disease detection. Stop relying on slow, 
  costly lab tests and the uncertainty of visual guesswork. Simply upload an image of your fish to our intelligent platform, and within seconds,
  our cutting-edge model will swiftly analyze it for any potential pathogens, anomalies, or signs of stress. This immediate, high-fidelity analysis 
  provides you with the critical insights needed to pinpoint diseases like bacterial infections or parasitic threats at their earliest stage.
  By acting fast with targeted interventions, you can prevent widespread outbreaks, protect the health and vitality of your entire stock, 
  and maximize your profitability. Embrace the future of farming: stop guessing and start knowing—all with powerful, accurate technology right 
  at your fingertips.
</p>

        </section>

        {/* How It Works */}
        <section className="py-10 w-[80%] md:w-[100%] mx-auto text-center bg-white/5 backdrop-blur-md border border-white/10 shadow-xl rounded-2xl">
          <h2 className="text-4xl font-orbitron mb-10">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto px-6">
          <div className="p-6 shadow-lg rounded-2xl">
            <h3 className="font-semibold text-xl mb-2"> 1. Upload Image</h3>
            <p>Upload a clear image of your fish showing visible symptoms.</p>
          </div>
          <div className="p-6 shadow-lg rounded-2xl">
            <h3 className="font-semibold text-xl mb-2"> 2️. AI Analysis</h3>
            <p>Our model analyzes the image to detect diseases using deep learning.</p>
          </div>
          <div className="p-6  shadow-lg rounded-2xl">
            <h3 className="font-semibold text-xl mb-2"> 3️. Get Results</h3>
            <p>Receive instant disease reports and care recommendations.</p>
          </div>
        </div>

        </section>

        {/* Why Choose Us */}
        <section className="py-20 w-[90%] md:w-[100%] mx-auto text-center bg-white/10 backdrop-blur-md border border-white/10 shadow-xl rounded-2xl">
          <h2 className="text-4xl font-orbitron mb-10">Why Choose Our Platform?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto px-6">
          <div className="p-6  rounded-2xl shadow-md">
            <h3 className="text-xl font-semibold mb-2">⚡ Fast Detection</h3>
            <p>Get accurate disease results in seconds using our AI-powered system.</p>
          </div>
          <div className="p-6  rounded-2xl shadow-md">
            <h3 className="text-xl font-semibold mb-2">🎯 High Accuracy</h3>
            <p>Trained with thousands of fish images for precise diagnosis.</p>
          </div>
          <div className="p-6  rounded-2xl shadow-md">
            <h3 className="text-xl font-semibold mb-2">🌍 Farmer Friendly</h3>
            <p>Simple interface designed for ease of use — no technical skills needed.</p>
          </div>
        </div>
        </section>

        {/* CTA */}
        <section className="py-20 w-[90%] md:w-[100%] mx-auto text-center bg-white/5 backdrop-blur-lg border border-white/10 shadow-xl rounded-2xl">
         <h2 className="text-4xl font-orbitron mb-6">Ready to Detect Diseases?</h2>
        <p className="text-lg mb-6 max-w-2xl mx-auto">
          Upload your fish image and let our AI model do the rest.
        </p>

        {/* ✅ Button navigates to /upload page */}
        <Link href="/upload">
          <button className="px-8 py-4 bg-white text-black font-orbitron rounded-full transition-colors duration-300 ease-in-out hover:bg-black hover:text-white">
  Upload Image
</button>

        </Link>

        </section>

        {/* Footer */}
        <footer className="py-6 text-center text-gray-300">
          © 2025 Fish Disease Detector | By Mohammed Aimaan
        </footer>

      </div>
    </main>
  );
}

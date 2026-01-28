"use client";

import InteractiveEarth from "@/components/home/interactive_earth";

export default function EarthNetwork() {
  return (
    <section className="relative w-full min-h-screen bg-black text-white overflow-hidden flex items-center py-10">
      
      {/* ⭐ STAR BACKGROUND */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.15),transparent_40%),radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.12),transparent_40%),radial-gradient(circle_at_50%_80%,rgba(255,255,255,0.1),transparent_40%)] animate-pulse" />

      {/* ✨ STARS */}
      <div className="absolute inset-0 z-0 bg-[url('/assets/stars.png')] bg-cover opacity-40 animate-[moveStars_120s_linear_infinite]" />

      {/* 🪐 FLOATING PLANETS (hidden on small screens) */}
      <div className="hidden sm:block absolute top-20 left-20 w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-indigo-700 blur-sm animate-floatSlow" />
      <div className="hidden sm:block absolute bottom-32 left-1/3 w-14 h-14 rounded-full bg-gradient-to-br from-pink-500 to-red-600 blur-sm animate-float" />
      <div className="hidden sm:block absolute top-1/3 right-20 w-24 h-24 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 blur-sm animate-floatSlower" />

      {/* CONTENT */}
      <div className="relative z-10 w-full flex flex-col-reverse lg:flex-row items-center">
        
        {/* LEFT CONTENT */}
        <div className="w-full lg:w-1/2 px-6 sm:px-10 lg:px-16 text-center lg:text-left mt-10 lg:mt-0">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-5 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 bg-clip-text text-transparent animate-gradient">
            We Serve Our Services Globally
          </h2>

          <p className="text-gray-300 text-base sm:text-lg lg:text-xl mb-6 leading-relaxed">
            We build powerful digital ecosystems that connect people, platforms,
            and businesses across the globe — securely, reliably, and at scale.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center lg:justify-start">
            <button className="px-8 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 hover:scale-105 transition">
              Explore Our Network
            </button>
            <button className="px-8 py-3 rounded-full border border-white/20 hover:bg-white/10 transition">
              About Company
            </button>
          </div>
        </div>

        {/* RIGHT EARTH */}
        <div className="w-full lg:w-1/2 h-[320px] sm:h-[400px] lg:h-auto">
          <InteractiveEarth />
        </div>

      </div>
    </section>
  );
}

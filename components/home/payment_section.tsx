"use client";

import Payment from "@/components/home/payment";

export default function PaymentSection() {
  return (
    <section className="relative w-full bg-black text-white py-24 lg:px-10 overflow-hidden">
      {/* Glow background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-indigo-900/20" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* RIGHT 3D */}
        <Payment />
        {/* LEFT CONTENT */}
        <div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 bg-clip-text text-transparent">
            We Accept All Payment Methods
          </h2>

          <p className="text-gray-300 text-lg mb-6 max-w-xl">
            We support global payments with flexible options including
            cryptocurrencies and international currencies — making transactions
            seamless, fast, and secure worldwide.
          </p>

          <ul className="space-y-3 text-gray-400">
            <li>💳 Credit & Debit Cards</li>
            <li>₿ Cryptocurrency Payments</li>
            <li>💵 USD, EUR & Global Currencies</li>
            <li>🇮🇳 INR & Local Payment Methods</li>
          </ul>

          <div className="mt-8">
            <button className="px-8 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 hover:scale-105 transition">
              Start a Payment
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

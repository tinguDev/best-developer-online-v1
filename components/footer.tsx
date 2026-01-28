"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

type Blob = {
  x: number;
  y: number;
  dx: number;
  dy: number;
  duration: number;
};

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [year, setYear] = useState<number | null>(null);
  const [blobs, setBlobs] = useState<Blob[]>([]);

  /* ---------------- CLIENT ONLY VALUES ---------------- */
  useEffect(() => {
    setYear(new Date().getFullYear());

    const generatedBlobs: Blob[] = Array.from({ length: 8 }).map(() => ({
      x: Math.random() * 1000,
      y: Math.random() * 800,
      dx: Math.random() * 1000,
      dy: Math.random() * 800,
      duration: Math.random() * 20 + 20,
    }));

    setBlobs(generatedBlobs);
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 3000);
  };

  /* ---------------- DATA ---------------- */
  const footerLinks = {
    product: [
      { name: "Web Development", href: "#" },
      { name: "Mobile Apps", href: "#" },
      { name: "UI/UX Design", href: "#" },
      { name: "Digital Strategy", href: "#" },
      { name: "E-commerce", href: "#" },
    ],
    company: [
      { name: "About Us", href: "#" },
      { name: "Our Team", href: "#" },
      { name: "Careers", href: "#" },
      { name: "Blog", href: "#" },
      { name: "Press", href: "#" },
    ],
    resources: [
      { name: "Case Studies", href: "#" },
      { name: "White Papers", href: "#" },
      { name: "Webinars", href: "#" },
      { name: "Documentation", href: "#" },
      { name: "Support", href: "#" },
    ],
  };

  return (
    <footer className="relative bg-gray-900 text-gray-300 overflow-hidden">
      {/* Static overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-900 to-black opacity-90" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500 to-transparent" />

      {/* Animated blobs (SAFE) */}
      <div className="absolute inset-0 overflow-hidden">
        {blobs.map((b, i) => (
          <motion.div
            key={i}
            className="absolute w-64 h-64 rounded-full bg-gradient-to-r from-indigo-500/5 to-purple-500/5 blur-3xl"
            style={{ left: b.x, top: b.y }}
            animate={{
              x: b.dx,
              y: b.dy,
            }}
            transition={{
              duration: b.duration,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "linear",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-white mb-4">
              Best
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-pink-400">
                Developer
              </span>
            </h2>
            <p className="text-gray-400 max-w-md">
              We transform ideas into exceptional digital experiences that drive
              growth and success.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-white font-semibold mb-4 capitalize">
                {title}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-white transition"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="my-12 h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-gray-400">
          <p>
            © {year ?? "—"} Best-Developer. All rights reserved.
          </p>

          <button
            onClick={() =>
              window.scrollTo({ top: 0, behavior: "smooth" })
            }
            className="px-4 py-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Particle = {
  left: number;
  top: number;
  x: number;
  y: number;
  duration: number;
};

type Orb = {
  left: number;
  top: number;
  color: string;
  duration: number;
};

function ImageSlider({ images }: { images: string[] }) {
  const [paused, setPaused] = useState(false);

  return (
    <div
      className="relative h-60 overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <motion.div
        className="flex h-full"
        animate={{
          x: paused ? undefined : ["0%", "-100%"],
        }}
        transition={{
          duration: 35,
          ease: "linear",
          repeat: Infinity,
        }}
        style={{ width: `${images.length * 100}%` }}
      >
        {[...images, ...images].map((img, i) => (
          <div
            key={i}
            className="h-60 w-full flex-shrink-0 bg-contain bg-center"
            style={{ backgroundImage: `url(${img})` }}
          />
        ))}
      </motion.div>

      {/* Overlay gradient (same as before) */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
    </div>
  );
}


export default function OurWork() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorVariant, setCursorVariant] = useState("default");
  const containerRef = useRef<HTMLDivElement>(null);

  const [particles, setParticles] = useState<Particle[]>([]);
  const [orbs, setOrbs] = useState<Orb[]>([]);

  /* -------------------- MOUSE TRACKING -------------------- */
  useEffect(() => {
    const move = (e: MouseEvent) =>
      setMousePosition({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  /* -------------------- RANDOM (CLIENT ONLY) -------------------- */
  useEffect(() => {
    const generatedParticles: Particle[] = Array.from({ length: 20 }).map(
      () => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        x: Math.random() * 100,
        y: Math.random() * 100,
        duration: Math.random() * 10 + 10,
      })
    );

    setParticles(generatedParticles);

    const colors = [
      "rgba(99,102,241,0.15)",
      "rgba(168,85,247,0.15)",
      "rgba(236,72,153,0.15)",
    ];

    setOrbs(
      colors.map((color, i) => ({
        left: 30 + i * 20,
        top: 20 + i * 25,
        color,
        duration: 20 + i * 5,
      }))
    );
  }, []);

  /* -------------------- DATA -------------------- */
  const categories = [
    { id: "all", name: "All Projects", icon: "✨" },
    { id: "web", name: "Web Dev", icon: "🌐" },
    { id: "mobile", name: "Mobile Apps", icon: "📱" },
    { id: "design", name: "UI/UX Design", icon: "🎨" },
    { id: "ecommerce", name: "E-commerce", icon: "🛒" },
    { id: "ai", name: "AI/ML", icon: "🤖" },
  ];

    const projects = [
    {
      id: 1,
      title: "Quantum Finance Dashboard",
      category: "web",
      images: [
        // finance / dashboard / analytics
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80",
        "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=900&q=80",
        "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=900&q=80",
        "https://images.unsplash.com/photo-1642543348745-03b1219733d6?w=900&q=80",
      ],
      year: "2024",
      status: "Live",
      client: "CryptoBank",
      technologies: ["Next.js", "TypeScript", "WebGL"],
      glowColor: "from-blue-500 to-cyan-500",
      description: "Advanced financial analytics platform",
    },
    {
      id: 2,
      title: "NeuroFit AI Trainer",
      category: "ai",
      images: [
        // fitness / ai / health
        "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=900&q=80",
        "https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=900&q=80",
        "https://images.unsplash.com/photo-1594737625785-cf8c4b77b7c7?w=900&q=80",
        "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=900&q=80",
      ],
      year: "2024",
      status: "Beta",
      client: "FitTech",
      technologies: ["TensorFlow", "React Native"],
      glowColor: "from-green-500 to-emerald-500",
      description: "AI-powered personal fitness trainer",
    },
    {
      id: 3,
      title: "E-Commerce Growth Platform",
      category: "ecommerce",
      images: [
        // ecommerce / shopping
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900&q=80",
        "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=900&q=80",
        "https://images.unsplash.com/photo-1607082350899-7e105aa886ae?w=900&q=80",
        "https://images.unsplash.com/photo-1586880244406-556ebe35f282?w=900&q=80",
      ],
      year: "2023",
      status: "Live",
      client: "ShopVerse",
      technologies: ["Next.js", "Stripe", "Tailwind"],
      glowColor: "from-pink-500 to-purple-500",
      description: "High-conversion e-commerce ecosystem",
    },
  ];


  const filteredProjects = projects.filter(
    (p) => activeFilter === "all" || p.category === activeFilter
  );

  const selectedProjectData = selectedProject
    ? projects.find((p) => p.id === selectedProject)
    : null;

  /* -------------------- CURSOR -------------------- */
  const cursorScale =
    cursorVariant === "card" ? 2 : cursorVariant === "button" ? 1.5 : 1;

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 overflow-hidden py-20"
    >
      {/* ---------------- BACKGROUND ---------------- */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Grid */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />

        {/* Particles */}
        {particles.map((p, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              opacity: 0.3,
              filter: "blur(1px)",
            }}
            animate={{
              x: `${p.x}vw`,
              y: `${p.y}vh`,
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}

        {/* Orbs */}
        {orbs.map((orb, i) => (
          <motion.div
            key={i}
            className="absolute w-96 h-96 rounded-full mix-blend-screen"
            style={{
              left: `${orb.left}%`,
              top: `${orb.top}%`,
              filter: "blur(40px)",
              background: `radial-gradient(circle, ${orb.color}, transparent 70%)`,
            }}
            animate={{
              x: [0, 100, 0],
              y: [0, 50, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: orb.duration,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* ---------------- CURSOR ---------------- */}
      <motion.div
        className="fixed z-50 w-8 h-8 rounded-full pointer-events-none mix-blend-difference"
        animate={{
          x: mousePosition.x - 16,
          y: mousePosition.y - 16,
          scale: cursorScale,
          backgroundColor: "#ffffff",
        }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      />

      {/* ---------------- CONTENT ---------------- */}
      <div className="relative z-10 container mx-auto px-6">
        <h2 className="text-5xl font-bold text-center mb-16 text-white">
          Our Work
        </h2>

        <div className="flex justify-center gap-3 mb-12 flex-wrap">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveFilter(c.id)}
              className={`px-5 py-3 rounded-xl ${
                activeFilter === c.id
                  ? "bg-purple-600 text-white"
                  : "bg-white/10 text-gray-300"
              }`}
            >
              {c.icon} {c.name}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredProjects.map((p) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 40 }}
                whileHover={{ y: -10 }}
                className="relative group"
              >
                <div
                  className={`absolute -inset-1 bg-gradient-to-r ${p.glowColor} blur-xl opacity-0 group-hover:opacity-30`}
                />
                <div className="relative bg-black/80 border border-gray-800 rounded-2xl overflow-hidden">
                  <ImageSlider images={p.images} />
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2">
                      {p.title}
                    </h3>
                    <p className="text-gray-400 mb-4">{p.description}</p>
                    <button
                      onClick={() => setSelectedProject(p.id)}
                      className="text-purple-400 font-semibold"
                    >
                      Explore →
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* ---------------- MODAL ---------------- */}
      <AnimatePresence>
        {selectedProjectData && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/80 z-50"
              onClick={() => setSelectedProject(null)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              className="fixed inset-10 bg-black rounded-2xl z-50 p-8 text-white"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
            >
              <h3 className="text-3xl font-bold mb-4">
                {selectedProjectData.title}
              </h3>
              <p className="text-gray-400">
                {selectedProjectData.description}
              </p>
              <button
                className="mt-6 px-6 py-3 bg-purple-600 rounded-lg"
                onClick={() => setSelectedProject(null)}
              >
                Close
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}

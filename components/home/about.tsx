"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LINES = [
    "Hi there",
    "My Name is Shivam Soni",
    'I am a Full-Stack Developer',
    "I Build Amazing Web Experiences",
    "Let's Create Something Great Together",
    "See Our Work",
];

export default function ScrollFullscreenText() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      if (!wrapperRef.current) return;

      const rect = wrapperRef.current.getBoundingClientRect();
      const scrollHeight = rect.height - window.innerHeight;
      if (scrollHeight <= 0) return;

      const progress = Math.min(
        Math.max(-rect.top / scrollHeight, 0),
        1
      );

      const index = Math.floor(progress * LINES.length);
      setActiveIndex(Math.min(index, LINES.length - 1));
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* ---------- SCROLL TEXT SECTION ---------- */}
        <section
            ref={wrapperRef}
            className="relative h-[500vh] text-white"
        >
            <div className="sticky top-0 bg-black h-screen flex items-center justify-center">
                {/* 🌌 GALAXY BACKGROUND */}
                <div className="galaxy-bg absolute inset-0 -z-10" />
                <AnimatePresence mode="wait">
                    <motion.h1
                    key={activeIndex}
                    initial={{ opacity: 0, y: 80 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -80 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="
                        text-center font-extrabold leading-tight px-6
                        text-[12vw] md:text-[8vw] lg:text-[6vw]
                        bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400
                        bg-[length:300%_300%]
                        bg-clip-text text-transparent
                        animate-text-gradient
                    "
                    >
                    {LINES[activeIndex]}
                    </motion.h1>
                </AnimatePresence>
            </div>
        </section>

      {/* ---------- TEXT GRADIENT ANIMATION ---------- */}
      <style jsx global>{`
        /* 🌌 Galaxy Star Background */
        .galaxy-bg {
            background-color: linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px);
            background-image:
            radial-gradient(1.5px 1.5px at 20% 30%, #ffffff, transparent),
            radial-gradient(1px 1px at 80% 20%, #ffffff, transparent),
            radial-gradient(2px 2px at 50% 80%, #ffffff, transparent),
            radial-gradient(1.5px 1.5px at 70% 60%, #ffffff, transparent),
            radial-gradient(1px 1px at 30% 70%, #ffffff, transparent),
            radial-gradient(2px 2px at 90% 40%, #ffffff, transparent),
            radial-gradient(1.5px 1.5px at 10% 50%, #ffffff, transparent),
            radial-gradient(1px 1px at 60% 10%, #ffffff, transparent);
            animation: galaxyFloat 80s linear infinite;
        }

        @keyframes galaxyFloat {
            from {
            background-position: 0 0;
            }
            to {
            background-position: -2000px 2000px;
            }
        }

        @keyframes textGradientMove {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }

        .animate-text-gradient {
          animation: textGradientMove 5s ease infinite;
        }
      `}</style>
    </>
  );
}

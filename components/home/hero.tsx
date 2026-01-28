"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";

export default function Hero() {
  const titleRef = useRef(null);
  const subRef = useRef(null);
  const btnRef = useRef(null);
  const containerRef = useRef(null);
  const gradientTextRef = useRef(null);
  
  // State for mouse position tracking
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorVariant, setCursorVariant] = useState("default");
  const [viewport, setViewport] = useState({ width: 0, height: 0 });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      setViewport({ width, height });
      setIsMobile(width < 768); // 768px is the md breakpoint in Tailwind
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    // Main timeline animation
    const tl = gsap.timeline({ delay: 0.5 });

    tl.fromTo(
      titleRef.current,
      { y: 80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: "power4.out" }
    )
      .fromTo(
        subRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power4.out" },
        "-=0.6"
      )
      .fromTo(
        btnRef.current,
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.8, ease: "back.out(1.7)" },
        "-=0.4"
      );

    // Gradient animation
    if (gradientTextRef.current) {
      gsap.to(gradientTextRef.current, {
        backgroundPosition: "200% 0%",
        duration: 5,
        ease: "linear",
        repeat: -1,
      });
    }

    // Only add mouse effects on larger screens (md and above)
    if (!isMobile) {
      // Mouse move handler
      const handleMouseMove = (e: MouseEvent) => {
        setMousePosition({ x: e.clientX, y: e.clientY });
        
        // Parallax effect for background
        if (containerRef.current) {
          const container = containerRef.current as HTMLDivElement;
          const x = (e.clientX / window.innerWidth - 0.5) * 20;
          const y = (e.clientY / window.innerHeight - 0.5) * 20;
          
          gsap.to(container, {
            x: x,
            y: y,
            duration: 1.5,
            ease: "power2.out"
          });
        }
      };

      window.addEventListener("mousemove", handleMouseMove);

      // Cleanup
      return () => {
        window.removeEventListener("mousemove", handleMouseMove);
      };
    }
  }, [isMobile]); // Re-run effect when isMobile changes

  // Mouse enter/leave handlers for buttons - only on desktop
  const handleMouseEnter = () => {
    if (!isMobile) setCursorVariant("hover");
  };
  
  const handleMouseLeave = () => {
    if (!isMobile) setCursorVariant("default");
  };

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      {/* Custom cursor - only show on desktop */}
      {!isMobile && (
        <motion.div
          className="fixed z-50 w-8 h-8 rounded-full pointer-events-none mix-blend-difference hidden md:block"
          animate={{
            x: mousePosition.x - 16,
            y: mousePosition.y - 16,
            scale: cursorVariant === "hover" ? 1.5 : 1,
            backgroundColor: cursorVariant === "hover" ? "#ffffff" : "#9333ea"
          }}
          transition={{
            type: "spring",
            stiffness: 500,
            damping: 28,
            mass: 0.5
          }}
        />
      )}
      
      {/* Mobile touch indicator */}
      {isMobile && (
        <div className="fixed bottom-10 left-1/2 transform -translate-x-1/2 z-50 md:hidden">
          <div className="flex flex-col items-center space-y-2">
            <motion.div
              className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center"
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.7, 1, 0.7]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <div className="flex flex-col items-center space-y-1">
                <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
              </div>
            </motion.div>
            <motion.p
              className="text-white/70 text-sm font-medium"
              animate={{
                opacity: [0.5, 1, 0.5]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              Touch to explore
            </motion.p>
          </div>
        </div>
      )}
      
      {/* Floating particles */}
      {viewport.width > 0 && (
        <div className="absolute inset-0 z-0 overflow-hidden">
          {Array.from({ length: isMobile ? 8 : 15 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-purple-400 rounded-full"
              initial={{
                x: Math.random() * viewport.width,
                y: Math.random() * viewport.height,
              }}
              animate={{
                x: Math.random() * viewport.width,
                y: Math.random() * viewport.height,
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "linear",
              }}
            />
          ))}
        </div>
      )}
      
      {/* Background Video with enhanced overlay */}
      {/* Remove parallax effect on mobile by not applying containerRef animation */}
      {isMobile ? (
        <div className="absolute inset-0">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            loop
            muted
            playsInline
          >
            <source src="/assets/home-hero.mp4" type="video/mp4" />
          </video>
          {/* ... rest of the overlay code ... */}
        </div>
      ) : (
        <div ref={containerRef} className="absolute inset-0">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            loop
            muted
            playsInline
          >
            <source src="/assets/home-hero.mp4" type="video/mp4" />
          </video>
          {/* ... rest of the overlay code ... */}
        </div>
      )}

      {/* Animated gradient overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.8 }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0 bg-gradient-to-br from-purple-900/30 via-black/70 to-indigo-900/30"
      />
      
      {/* Dynamic gradient overlay */}
      <motion.div
        animate={{
          background: [
            "radial-gradient(circle at 20% 50%, rgba(139, 92, 246, 0.2) 0%, transparent 50%)",
            "radial-gradient(circle at 80% 20%, rgba(236, 72, 153, 0.2) 0%, transparent 50%)",
            "radial-gradient(circle at 40% 80%, rgba(59, 130, 246, 0.2) 0%, transparent 50%)",
            "radial-gradient(circle at 20% 50%, rgba(139, 92, 246, 0.2) 0%, transparent 50%)",
          ],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute inset-0 mix-blend-overlay"
      />

      {/* Content */}
      <div className="relative z-10 flex h-full items-center justify-center">
        <div className="text-center px-4 max-w-4xl">
          {/* Animated background glow behind text */}
          <motion.div
            className="absolute inset-0 -z-10 blur-3xl opacity-30"
            animate={{
              background: [
                "radial-gradient(600px circle at 50% 50%, rgba(139, 92, 246, 0.4), transparent)",
                "radial-gradient(600px circle at 50% 50%, rgba(236, 72, 153, 0.4), transparent)",
                "radial-gradient(600px circle at 50% 50%, rgba(139, 92, 246, 0.4), transparent)",
              ],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "linear"
            }}
          />

          {/* Heading with enhanced gradient animation */}
          <h1
            ref={titleRef}
            className="text-3xl sm:text-4xl md:text-6xl lg:text-6xl font-extrabold text-white leading-tight mb-4 sm:mb-6 relative"
          >
            We Don't Just Code <br />
            <span
              ref={gradientTextRef}
              className="inline-block bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-500 bg-[length:200%_auto] bg-clip-text text-transparent animate-gradient-x"
            >
              We Build Digital Success
            </span>
            
            {/* Animated underline effect */}
            <motion.div
              className="h-1 w-0 mx-auto mt-2 sm:mt-4 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-500"
              initial={{ width: 0 }}
              animate={{ width: isMobile ? "200px" : "300px" }}
              transition={{ delay: 1.8, duration: 1, ease: "easeOut" }}
            />
          </h1>

          {/* Sub Heading with typewriter effect */}
          <motion.p
            ref={subRef}
            className="text-base sm:text-lg md:text-xl text-gray-300 mb-6 sm:mb-10 max-w-2xl mx-auto px-2 sm:px-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
          >
            Custom-built solutions that turn ideas into scalable,
            high-performing products
          </motion.p>

          {/* CTA Buttons with enhanced hover effects - adjusted for mobile */}
          <div ref={btnRef} className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 px-4 sm:px-0">
            <motion.button
              className="px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-black bg-white relative overflow-hidden group"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              whileHover={!isMobile ? { scale: 1.05 } : {}}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10">Get Started</span>
              {!isMobile && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-500"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              )}
            </motion.button>

            <motion.button
              className="px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-white border border-white/40 relative overflow-hidden group"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              whileHover={!isMobile ? { 
                scale: 1.05,
                borderColor: "rgba(255,255,255,1)"
              } : {}}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10">View Work</span>
              {!isMobile && (
                <motion.div
                  className="absolute inset-0 bg-white/10 backdrop-blur-sm"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              )}
            </motion.button>
          </div>

          {/* Scroll indicator - only show on desktop */}
          {!isMobile && (
            <motion.div
              className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center">
                <motion.div
                  className="w-1 h-3 bg-white rounded-full mt-2"
                  animate={{ opacity: [0.2, 1, 0.2] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              </div>
            </motion.div>
          )}
        </div>
      </div>
      
      {/* Add custom styles for gradient animation */}
      <style jsx>{`
        @keyframes gradient-x {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        
        .animate-gradient-x {
          animation: gradient-x 3s ease infinite;
          background-size: 200% 200%;
        }
        
        /* Mobile touch feedback */
        @media (max-width: 767px) {
          button:active {
            transform: scale(0.95);
            transition: transform 0.1s ease;
          }
        }
      `}</style>
    </section>
  );
}
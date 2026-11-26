import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import GoldParticles from './GoldParticles';

export default function Hero() {
  const [ripples, setRipples] = useState([]);

  // --- 3D Tilt Logic ---
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });
  
  // Tilt range (degrees). Increased slightly for better mobile effect
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["20deg", "-20deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-20deg", "20deg"]);

  // Handle Desktop Mouse Move
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  // --- Mobile Gyroscope Logic (Tilt phone to tilt card) ---
  useEffect(() => {
    const handleOrientation = (event) => {
      if (event.beta !== null && event.gamma !== null) {
        // Increase sensitivity: divide by 60 instead of 90
        const beta = Math.max(-45, Math.min(45, event.beta)) / 60; 
        const gamma = Math.max(-45, Math.min(45, event.gamma)) / 60;
        
        x.set(gamma);
        y.set(beta);
      }
    };

    if (window.DeviceOrientationEvent) {
      window.addEventListener('deviceorientation', handleOrientation);
    }
    return () => window.removeEventListener('deviceorientation', handleOrientation);
  }, [x, y]);

  // --- Touch Ripple & Tap Tilt Logic ---
  const handleTouchStart = (e) => {
    // 1. Ripple Effect
    const rect = e.currentTarget.getBoundingClientRect();
    const touch = e.touches[0];
    const newRipple = {
      id: Date.now(),
      x: touch.clientX - rect.left,
      y: touch.clientY - rect.top,
    };
    setRipples((prev) => [...prev, newRipple]);

    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 1000);

    // 2. Tap Tilt Effect (Tilts based on where you tap)
    const xPct = (touch.clientX - rect.left) / rect.width - 0.5;
    const yPct = (touch.clientY - rect.top) / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  return (
    <div className="flex flex-col items-center justify-center text-center px-4 pt-32 md:pt-48 pb-20 relative z-10 perspective-[1000px] overflow-visible">
      
      <GoldParticles />

      {/* Glowing Golden Cross - Animates ONCE and stays visible */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }} // Ensures the entrance only happens once
        transition={{ duration: 1, type: "spring", bounce: 0.5 }}
        className="text-7xl md:text-8xl text-gold mb-6 z-10 drop-shadow-[0_0_30px_rgba(250,204,21,0.9)]"
      >
        ✟
      </motion.div>

      {/* Main Title */}
      <motion.h1 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        className="text-4xl md:text-6xl font-bold text-gold drop-shadow-[0_0_20px_rgba(250,204,21,0.7)] mb-10 font-ethiopic leading-tight z-10"
      >
        የመዝሙር አልበም ምርቃት
      </motion.h1>

      {/* 3D Interactive Glass Card */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        className="w-full max-w-2xl z-10"
      >
        <motion.div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleMouseLeave} // Resets tilt when finger is lifted
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
          }}
          className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative overflow-hidden transition-shadow hover:shadow-[0_20px_60px_rgba(250,204,21,0.2)]"
        >
          {/* Render Ripples */}
          {ripples.map((ripple) => (
            <motion.span
              key={ripple.id}
              initial={{ scale: 0, opacity: 0.8 }}
              animate={{ scale: 4, opacity: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="absolute bg-gold rounded-full pointer-events-none"
              style={{
                top: ripple.y - 50,
                left: ripple.x - 50,
                width: 100,
                height: 100,
                mixBlendMode: "screen",
              }}
            />
          ))}

          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-3xl pointer-events-none"></div>

          <div style={{ transform: "translateZ(60px)" }} className="pointer-events-none relative z-10">
            <p className="text-lg md:text-2xl text-white leading-relaxed font-ethiopic drop-shadow-md">
              “እስትንፋስ ያለው ሁሉ እግዚአብሔርን ያመስግን”
            </p>
            <p className="text-gold mt-6 font-bold tracking-widest text-lg drop-shadow-[0_0_10px_rgba(250,204,21,0.8)]">
              መዝሙር 150:6
            </p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
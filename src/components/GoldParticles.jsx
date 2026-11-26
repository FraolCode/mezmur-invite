import { motion } from 'framer-motion';

export default function GoldParticles() {
  // Generate 35 particles
  const particles = Array.from({ length: 35 }).map((_, i) => ({
    id: i,
    size: Math.random() * 4 + 2, // 2px to 6px
    left: Math.random() * 100, // Random position across the width (0% to 100%)
    duration: Math.random() * 2 + 10, // 4s to 6s fall time
    delay: Math.random() * 5, // Random delay
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ 
            top: "-10%", // Start above the container
            opacity: 0 
          }}
          animate={{ 
            top: "110%", // Drop perfectly vertically to the bottom
            opacity: [0, 1, 1, 0] // Fade in, stay bright, fade out
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "linear", // Constant gravity speed
            times: [0, 0.1, 0.8, 1] 
          }}
          className="absolute rounded-full bg-gold"
          style={{
            left: `${p.left}%`, // Fixed horizontal position
            width: p.size,
            height: p.size, // Perfect circles
            boxShadow: "0 0 12px 3px rgba(250, 204, 21, 0.8)", // Glow
          }}
        />
      ))}
    </div>
  );
}
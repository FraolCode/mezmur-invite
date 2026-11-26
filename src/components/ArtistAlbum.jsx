import { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { Download, ChevronRight, CheckCircle2, X } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ArtistAlbum() {
  const [downloaded, setDownloaded] = useState(false);
  const [showBio, setShowBio] = useState(false);

  // --- 3D Tilt Logic (for Desktop Mouse) ---
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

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

  // --- Confetti & Image Download Logic ---
  const handleDownload = () => {
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.8 },
        colors: ['#FACC15', '#FFFFFF', '#0B1B3D']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.8 },
        colors: ['#FACC15', '#FFFFFF', '#0B1B3D']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();

    setDownloaded(true);

    setTimeout(() => {
      const link = document.createElement('a');
      // CHANGED: Point to the image file and download as PNG
      link.href = '/card.png'; 
      link.download = 'Mezmur_Album_Invitation.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      setTimeout(() => setDownloaded(false), 3000);
    }, 500);
  };

  return (
    <>
      <div className="max-w-6xl mx-auto px-4 py-20 relative z-10 flex flex-col lg:flex-row items-center gap-16 lg:gap-8">
        
        {/* --- LEFT SIDE: Artist Profile --- */}
        <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left">
          
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative w-64 h-64 md:w-80 md:h-80 mb-8"
          >
            <motion.div 
              animate={{ scale: [1, 1.05, 1], opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 rounded-full border-4 border-gold shadow-[0_0_40px_rgba(250,204,21,0.6)]"
            ></motion.div>
            
            <div className="absolute inset-2 rounded-full overflow-hidden border-4 border-[#0B1B3D] bg-deep-blue">
              <img 
                src="/zemari.jpg" 
                alt="Artist" 
                className="w-full h-full object-cover object-top"
              />
            </div>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, x: -30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gold mb-4 font-ethiopic drop-shadow-[0_0_15px_rgba(250,204,21,0.5)]">
              ዘማሪ መምህር ይትባረክ ተገኝ
            </h2>
            <p className="text-white/80 leading-relaxed font-ethiopic mb-6 max-w-md text-lg">
              በእምነትና በቅንነት የተሞላውን መንፈሳዊ መዝሙር የያዘውን ይህን የመዝሙር አልበም ምርቃት ሥነ-ሥርዓት በጋራ እንድናከብር፣ በክብር እንጋብዝዎታለን።
            </p>
            
            <button 
              onClick={() => setShowBio(true)}
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-gold/30 text-gold px-6 py-3 rounded-full transition-all hover:shadow-[0_0_20px_rgba(250,204,21,0.3)] mx-auto lg:mx-0 group"
            >
              ተጨማሪ ይመልከቱ 
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>

        {/* --- RIGHT SIDE: 3D Floating Album Cover --- */}
        <div className="flex-1 flex flex-col items-center relative perspective-[1000px]">
          
          {/* The Continuous Floating & Tapping Wrapper */}
          <motion.div
            animate={{
              y: [0, -15, 0], 
              rotateZ: [0, 1, 0, -1, 0], 
            }}
            transition={{
              duration: 5, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
            whileTap={{ scale: 0.95 }} 
            className="w-full flex justify-center"
          >
            <motion.div 
              initial={{ opacity: 0, y: 50, rotateY: 30 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              className="relative w-72 h-96 md:w-80 md:h-[420px] cursor-pointer group"
            >
              <div className="absolute -inset-4 bg-gold/20 blur-3xl rounded-full group-hover:bg-gold/40 transition-all duration-500"></div>
              
              <div 
                className="relative w-full h-full rounded-xl overflow-hidden border-2 border-gold/50 shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
                style={{ transform: "translateZ(40px)" }}
              >
                 <img 
                   src="/card.png" 
                   alt="Album Cover" 
                   className="w-full h-full object-cover"
                 />
                 <div className="absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-12"
          >
            <button 
              onClick={handleDownload}
              className="relative group bg-gold hover:bg-yellow-400 text-[#0B1B3D] font-bold px-8 py-4 rounded-xl shadow-[0_0_30px_rgba(250,204,21,0.5)] transition-all hover:scale-105 active:scale-95 flex items-center gap-3 overflow-hidden"
            >
              <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent group-hover:animate-[shimmer_1.5s_infinite]"></div>
              
              {downloaded ? <CheckCircle2 size={24} /> : <Download size={24} />}
              <span className="text-lg">
                {downloaded ? 'በተሳካ ሁኔታ ወርዷል!' : 'የምርቃት ካርድ አውርድ'}
              </span>
            </button>
          </motion.div>

        </div>
      </div>

      {/* --- THE POPUP MODAL (Bio Story) --- */}
      <AnimatePresence>
        {showBio && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setShowBio(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#0B1B3D] border border-gold/30 rounded-3xl p-6 md:p-10 max-w-2xl w-full shadow-[0_0_50px_rgba(250,204,21,0.2)] relative max-h-[80vh] overflow-y-auto"
            >
              <button 
                onClick={() => setShowBio(false)}
                className="absolute top-4 right-4 text-white/50 hover:text-gold transition-colors bg-white/5 p-2 rounded-full"
              >
                <X size={24} />
              </button>

              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold text-gold font-ethiopic mb-2">ስለ አልበሙ ታሪክ</h3>
                {/* UPDATED NAME HERE */}
                <p className="text-white/60 text-sm">የዘማሪ መምህር ይትባረክ ተገኝ የምስክርነት ታሪክ</p>
              </div>

              <div className="space-y-6 text-white/80 font-ethiopic leading-loose">
                <p>
                  ይህ አልበም በቀላሉ የተሰራ አይደለም። ከብዙ ጸሎት፣ ከእንባ እና ከጾም የተገኘ መንፈሳዊ ስጦታ ነው። እያንዳንዱ ዘፈን በሕይወቴ ውስጥ ያለፍኩበትን የእግዚአብሔርን ታማኝነት የሚገልጽ ምስክርነት ነው።
                </p>
                <p>
                  ዓላማው ሰዎች በሙዚቃው እንዲዝናኑ ብቻ ሳይሆን፣ በዜማው ውስጥ ያለውን የተስፋ መልእክት እየሰሙ ልባቸው ወደ እግዚአብሔር እንዲቀርብ ማድረግ ነው። በዚህ ምርቃት ላይ በመገኘት የዚህ ስራ አካል ይሁኑ!
                </p>
              </div>

              <div className="mt-8 flex justify-center">
                <button 
                  onClick={() => setShowBio(false)}
                  className="bg-gold/10 border border-gold/30 text-gold hover:bg-gold/20 px-8 py-2 rounded-full transition-colors font-bold"
                >
                  ገባኝ
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
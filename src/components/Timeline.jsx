import { useState, useRef, useEffect } from 'react';
import { Flame, Music, Book, Disc, Star, Heart, Cross, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const scheduleData = [
  { 
    id: 1, 
    icon: <Flame size={20} />, 
    title: "ጸሎት", 
    subtitle: "የመክፈቻ ጸሎት",
    description: "በጸሎት እንጀምራለን። እግዚአብሔር በመካከላችን እንዲገኝ እና ልባችንን እንዲከፍትልን በአንድነት እንማለዳለን።",
    highlights: ["የመክፈቻ ጸሎት", "የእግዚአብሔር ፊት መፈለግ"],
  },
  { 
    id: 2, 
    icon: <Music size={20} />, 
    title: "መዝሙር", 
    subtitle: "ዝማሬ", // Changed from የመዝሙር አምልኮ to match your file
    description: "ዝማሬ ፕሮግራም .........", // Updated to match your file
    highlights: ["ዝርዝር 1", "ዝርዝር2"], // Updated to match your file
  },
  { 
    id: 3, 
    icon: <Book size={20} />, 
    title: "ትምህርት", 
    subtitle: "የእግዚአብሔር ቃል",
    description: "ቃሉ ሕያው ነው። ከእግዚአብሔር ቃል የሚገኘውን ጥበብ እና መንፈሳዊ ትምህርት እንሰማለን። ሕይወትዎን የሚለውጥ ቃል ይሆንልዎታል።",
    highlights: ["የእግዚአብሔር ቃል ትምህርት", "መንፈሳዊ ምክር"],
  },
  { 
    id: 4, 
    icon: <Disc size={20} />, 
    title: "የመዝሙር ዳሰሳ", 
    subtitle: "የአልበም ዳሰሳ",
    description: "አዲሱን አልበም ከመስማትዎ በፊት፣ ስለ እያንዳንዱ ዘፈን የሚያሳይ ልዩ ዳሰሳ እና የሙዚቃ ትርክት ይጠብቅዎታል።",
    highlights: ["የአልበም ታሪክ", "የዘፈኖች ትርክት"],
  },
  { 
    id: 5, 
    icon: <Star size={20} />, 
    title: "ምርቃት", 
    subtitle: "የአልበም ምርቃት",
    description: "በዚህ ልዩ ቀን አዲሱ የመዝሙር አልበም በይፋ ይለቀቃል። የምርቃት ስነ-ስርዓቱ ልብን የሚነካ እና የማይረሳ ጊዜ ይሆናል።",
    highlights: ["የአልበም ምርቃት ስነ-ስርዓት", "ልዩ የምስጋና ጊዜ"],
  },
  { 
    id: 6, 
    icon: <Heart size={20} />, 
    title: "ምስጋና", 
    subtitle: "የምስጋና ጊዜ",
    description: "በሰማያይ መላእክት እና በምድር ቅዱሳን አንድ ላይ ሆነን እግዚአብሔርን እናመስግናለን። ይህ የመጨረሻው የምስጋና ጊዜ በእምነት የተሞላ ይሆናል።",
    highlights: ["የጋራ ምስጋና", "የእግዚአብሔር ስም ክብር"],
  },
  { 
    id: 7, 
    icon: <Cross size={20} />, 
    title: "ጸሎት", 
    subtitle: "የመዝጊያ ጸሎት",
    description: "መርሃግብሩን በጸሎት እንጨርሳለን። እግዚአብሔር ይህን አልበም እና ይህን ምርቃት በረከት እንዲያደርግልን እንማለዳለን።",
    highlights: ["የመዝጊያ ጸሎት", "የበረከት ጸሎት"],
  },
];

export default function Timeline() {
  const [openId, setOpenId] = useState(1); 
  const contentRef = useRef(null);

  const activeItem = scheduleData.find(d => d.id === openId);

  const handleButtonClick = (id) => {
    setOpenId(id === openId ? null : id);
    if (window.innerWidth < 768) {
      setTimeout(() => {
        contentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 300); 
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-20 relative z-10 w-full">
      
      {/* Title */}
      <div className="flex items-center justify-center gap-4 mb-12">
        <div className="h-[1px] w-16 md:w-32 bg-gold/30"></div>
        <h2 className="text-3xl md:text-4xl font-bold text-gold font-ethiopic drop-shadow-[0_0_15px_rgba(250,204,21,0.5)]">
          የመርሃግብሩ ቅደም ተከተል
        </h2>
        <div className="h-[1px] w-16 md:w-32 bg-gold/30"></div>
      </div>

      <div className="flex flex-col md:flex-row gap-6 md:gap-10">
        
        {/* LEFT SIDE: Timeline Buttons */}
        <div className="flex flex-col gap-3 w-full md:w-1/3 relative">
          <div className="absolute left-[31px] top-8 bottom-8 w-[2px] bg-gradient-to-b from-gold/10 via-gold/50 to-gold/10"></div>

          {scheduleData.map((item) => (
            <button
              key={item.id}
              onClick={() => handleButtonClick(item.id)}
              className={`relative flex items-center gap-4 p-3 rounded-2xl transition-all duration-300 w-full text-left ${
                openId === item.id 
                  ? 'bg-white/10 backdrop-blur-md border border-gold/40 shadow-[0_0_20px_rgba(250,204,21,0.1)]' 
                  : 'hover:bg-white/5 border border-transparent'
              }`}
            >
              <div className={`z-10 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 shrink-0 ${
                openId === item.id 
                  ? 'bg-gold text-[#0B1B3D] shadow-[0_0_15px_rgba(250,204,21,0.8)] scale-110' 
                  : 'bg-[#0B1B3D] border-2 border-gold/50 text-gold'
              }`}>
                {item.icon}
              </div>
              
              <span className={`font-bold font-ethiopic text-md md:text-lg transition-colors ${
                openId === item.id ? 'text-gold' : 'text-white/70'
              }`}>
                {item.title}
              </span>
            </button>
          ))}
        </div>

        {/* RIGHT SIDE: Accordion Content */}
        <div className="w-full md:w-2/3" ref={contentRef}>
          <AnimatePresence mode="wait">
            {openId && activeItem && (
              <motion.div
                key={openId}
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.98 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="bg-[#0B1B3D]/70 backdrop-blur-xl border border-white/20 rounded-2xl p-6 md:p-8 shadow-2xl h-full flex flex-col sticky top-24"
              >
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-bold text-gold font-ethiopic">{activeItem.subtitle}</h3>
                  <div className="text-gold/50">
                    <ChevronUp size={24} />
                  </div>
                </div>
                
                {/* The "No Audio" message box is now shown for ALL items since audio was removed */}
                <div className="bg-white/5 rounded-2xl p-4 flex items-center justify-center gap-4 mb-6 border border-white/10 shadow-inner text-white/50 text-sm">
                  (የድምጽ ቅድመ-እይታ የለም)
                </div>

                <p className="text-white/90 font-ethiopic leading-relaxed text-lg mb-6">
                  {activeItem.description}
                </p>

                <div className="bg-gold/5 border border-gold/20 rounded-xl p-4 mt-auto">
                  <h4 className="text-gold font-bold font-ethiopic mb-3 text-sm tracking-wider uppercase">በዚህ ክፍል የሚጠብቁዎት</h4>
                  <ul className="space-y-2">
                    {activeItem.highlights.map((line, i) => (
                      <li key={i} className="flex items-center gap-3 text-white/80 font-ethiopic">
                        <span className="w-1.5 h-1.5 bg-gold rounded-full shrink-0"></span>
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
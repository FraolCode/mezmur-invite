import { useState } from 'react';
import { Calendar, Clock, MapPin, Download, Map, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function EventDetails() {
  const [showMap, setShowMap] = useState(false);

  // --- ICS File Generation Logic ---
  const generateICS = () => {
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Mezmur Album Release//EN',
      'BEGIN:VEVENT',
      'UID:' + new Date().getTime() + '@mezmur.com',
      'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z',
      // Event Date: Dec 24, 2025 at 4:00 PM (Replace with exact date if needed)
      'DTSTART:20251224T160000', 
      'DTEND:20251224T190000',
      'SUMMARY:የመዝሙር አልበም ምርቃት',
      'DESCRIPTION:የዘማሪ ዲ/ን በኛ ግርማ የመዝሙር አልበም ምርቃት',
      'LOCATION:አዲስ አበባ, ስቶሮስ',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'mezmur-album-release.ics');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const details = [
    { 
      icon: <Calendar size={28} />, 
      title: "ቀን", 
      value: "ታህሳስ 15, 2018 (ዓ.ም.)", 
      action: () => generateICS(),
      actionText: "Save the Date",
      actionIcon: <Download size={16} />
    },
    { 
      icon: <Clock size={28} />, 
      title: "ሰዓት", 
      value: "4:00 ሰዓት", 
    },
    { 
      icon: <MapPin size={28} />, 
      title: "ቦታ", 
      value: "አዲስ አበባ, ስቶሮስ", 
      action: () => setShowMap(!showMap),
      actionText: showMap ? "ዝጋ" : "አስይ ካርታ",
      actionIcon: showMap ? <X size={16} /> : <Map size={16} />
    },
  ];

  return (
    <div className="flex flex-col gap-6 max-w-5xl mx-auto px-4 relative z-10 w-full mt-10">
      
      {/* THE 3 CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {details.map((item, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            whileHover={{ scale: 1.03, y: -5 }}
            whileTap={{ scale: 0.98 }}
            className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 flex flex-col items-start gap-4 shadow-xl group transition-all duration-300 hover:border-gold/50 hover:shadow-[0_0_30px_rgba(250,204,21,0.15)] cursor-pointer"
          >
            {/* Icon with bounce animation on hover */}
            <div className="text-gold bg-[#0B1B3D]/50 p-4 rounded-xl group-hover:bg-gold/20 group-hover:animate-bounce transition-colors shadow-[0_0_15px_rgba(250,204,21,0.2)]">
              {item.icon}
            </div>
            
            <div>
              <h3 className="text-gold font-bold text-xl font-ethiopic mb-1">{item.title}</h3>
              <p className="text-white text-lg font-medium">{item.value}</p>
            </div>
            
            {item.action && (
              <button 
                onClick={item.action}
                className="mt-auto w-full bg-gold/90 hover:bg-gold text-[#0B1B3D] font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all hover:shadow-[0_0_20px_rgba(250,204,21,0.6)] active:scale-95"
              >
                {item.actionIcon}
                {item.actionText}
              </button>
            )}
          </motion.div>
        ))}
      </div>

      {/* INTERACTIVE MAP SECTION */}
      <AnimatePresence>
        {showMap && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -20 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -20 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="overflow-hidden w-full"
          >
            <div className="bg-[#0B1B3D]/60 backdrop-blur-xl border border-white/20 rounded-2xl p-2 flex flex-col md:flex-row items-center gap-4 shadow-xl mt-2">
              
              {/* Address Info */}
              <div className="p-6 md:w-1/3 w-full flex flex-col justify-center">
                <div className="flex items-center gap-2 text-gold mb-2">
                  <MapPin size={24} />
                  <h3 className="font-bold text-xl font-ethiopic">የቦታ ካርታ</h3>
                </div>
                <p className="text-white/80 text-sm mb-4">አዲስ አበባ, ኢትዮጵያ<br/>ደብረ ብስራት ቅድስት ገብርኤል</p>
              </div>

              {/* The REAL Interactive Google Map */}
              <div className="md:w-2/3 w-full h-64 md:h-56 rounded-xl overflow-hidden relative border border-white/10 shadow-inner">
                <iframe 
                  src="https://maps.google.com/maps?q=Addis%20Ababa,%20Ethiopia&t=&z=13&ie=UTF8&iwloc=&output=embed" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }}
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                  title="Event Location"
                ></iframe>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
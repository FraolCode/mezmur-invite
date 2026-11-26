import { useState, useEffect } from 'react';
import { Cross, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // 1. ORDERED LINKS MATCHING THE PAGE FLOW
  const menuLinks = [
    { name: "መነሻ", id: "home" },
    { name: "ዝርዝር መረጃ", id: "event-details" },
    { name: "መርሃግብር", id: "timeline" },
    { name: "አርቲስት", id: "artist" },
    { name: "አልበም", id: "album" }
  ];

  // 2. SCROLL SPY & SHRINK LOGIC
  useEffect(() => {
    const handleScroll = () => {
      // Shrink Navbar
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Scroll Spy (Highlight active link)
      const sections = menuLinks.map(link => document.getElementById(link.id));
      let current = 'home';
      
      sections.forEach(section => {
        if (section) {
          const sectionTop = section.offsetTop;
          // If we've scrolled past the top of the section (minus 200px offset)
          if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
          }
        }
      });
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  // 3. RELIABLE SMOOTH SCROLL FUNCTION
  const scrollToSection = (id) => {
    setIsMobileMenuOpen(false); // Close mobile menu first
    
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        const elementPosition = element.getBoundingClientRect().top;
        // Offset by 120px so the floating navbar doesn't cover the title
        const offsetPosition = elementPosition + window.pageYOffset - 120; 

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }, 300); // Wait 300ms for the mobile menu to close
  };

  return (
    <>
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-8 left-1/2 -translate-x-1/2 z-50 bg-[#0B1B3D]/60 backdrop-blur-xl border border-white/20 rounded-full flex items-center shadow-[0_8px_32px_rgba(0,0,0,0.5)] transition-all duration-500 ease-in-out ${
          scrolled && !isMobileMenuOpen
            ? "w-[130px] px-4 py-2 justify-between" 
            : "w-[95%] max-w-5xl px-6 py-4 justify-between"
        }`}
      >
        {/* Logo */}
        <div 
          onClick={() => scrollToSection('home')}
          className="flex items-center gap-3 text-gold cursor-pointer"
        >
          <Cross size={scrolled && !isMobileMenuOpen ? 22 : 28} className="transition-all duration-500 drop-shadow-[0_0_8px_rgba(250,204,21,0.8)]" />
          <span className={`font-bold font-ethiopic tracking-wide transition-all duration-500 overflow-hidden whitespace-nowrap ${
            scrolled && !isMobileMenuOpen ? "w-0 opacity-0" : "w-auto opacity-100"
          }`}>
            የመዝሙር አልበም
          </span>
        </div>
        
        {/* Desktop Links */}
        <div className={`hidden md:flex gap-8 text-sm font-medium transition-all duration-500 ${
          scrolled && !isMobileMenuOpen ? "opacity-0 w-0 overflow-hidden pointer-events-none" : "opacity-100 w-auto"
        }`}>
          {menuLinks.map((link) => (
            <button 
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className={`relative pb-1 font-ethiopic transition-colors cursor-pointer ${
                activeSection === link.id ? 'text-gold' : 'text-white/70 hover:text-gold'
              }`}
            >
              {link.name}
              {/* Animated Glowing Underline */}
              {activeSection === link.id && (
                <motion.span 
                  layoutId="underline"
                  className="absolute bottom-0 left-0 w-full h-[2px] bg-gold rounded-full shadow-[0_0_10px_rgba(250,204,21,0.8)]"
                />
              )}
            </button>
          ))}
        </div>

        {/* Hamburger Menu Icon */}
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="text-white hover:text-gold transition-colors z-50 relative cursor-pointer"
        >
          {isMobileMenuOpen ? (
            <X size={30} className="transition-all duration-300" />
          ) : (
            <Menu size={scrolled ? 24 : 30} className="transition-all duration-500" />
          )}
        </button>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, clipPath: "circle(0% at 90% 10%)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at 90% 10%)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 90% 10%)" }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed inset-0 z-40 bg-[#0B1B3D]/95 backdrop-blur-2xl flex flex-col items-center justify-center"
          >
            <div className="flex flex-col items-center gap-8">
              <Cross size={48} className="text-gold mb-4 drop-shadow-[0_0_15px_rgba(250,204,21,0.8)]" />
              
              {menuLinks.map((link, index) => (
                <motion.button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + (index * 0.1) }}
                  className={`text-2xl font-bold transition-colors font-ethiopic ${
                    activeSection === link.id ? 'text-gold' : 'text-white hover:text-gold'
                  }`}
                >
                  {link.name}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
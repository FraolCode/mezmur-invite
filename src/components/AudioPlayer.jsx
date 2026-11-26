import { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipBack, SkipForward, ListMusic, ChevronDown, Disc3 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';



const playlist = [
  { id: 1, title: "የእግዚአብሔር ቃር", src: "/1.mp3" },
  { id: 2, title: "በእምነት ንጸናለን", src: "/2.mp3" },
  { id: 3, title: "ምስጋና ለእርሱ", src: "/3.mp3" },
];

export default function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  const audioRef = useRef(null);
  const currentTrack = playlist[currentTrackIndex];

  // --- Play/Pause Logic ---
  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch((error) => {
          console.error("Playback failed:", error);
          setIsPlaying(false);
        });
    }
  };

  // --- Track Switching Logic ---
  const playTrack = (index) => {
    setCurrentTrackIndex(index);
    setIsPlaying(true);
  };

  const nextTrack = () => {
    const nextIndex = (currentTrackIndex + 1) % playlist.length;
    setCurrentTrackIndex(nextIndex);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    const prevIndex = (currentTrackIndex - 1 + playlist.length) % playlist.length;
    setCurrentTrackIndex(prevIndex);
    setIsPlaying(true);
  };

  // Effect to handle changing tracks
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.load(); // Load the new src
      if (isPlaying) {
        audioRef.current.play().catch(e => {
          console.error("Error playing track:", e);
          setIsPlaying(false);
        });
      }
    }
  }, [currentTrackIndex]);

  // --- Real-time Progress Logic ---
  const formatTime = (time) => {
    if (isNaN(time) || time === 0) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setProgress(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleSeek = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const clickedPercentage = x / rect.width;
    const newTime = clickedPercentage * duration;
    
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
      setProgress(newTime);
    }
  };

  const progressPercentage = duration > 0 ? (progress / duration) * 100 : 0;

  return (
    <>
      {/* HIDDEN AUDIO ELEMENT (This is what actually plays the music) */}
      <audio 
        ref={audioRef} 
        src={currentTrack.src}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={nextTrack}
      />

      <motion.div 
        initial={{ y: 150, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, duration: 0.8, type: "spring", bounce: 0.3 }}
        className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[95%] max-w-2xl z-[90]"
      >
        <div className="bg-[#0B1B3D]/90 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.8)] overflow-hidden transition-all duration-500">
          
          {/* --- EXPANDED PLAYLIST VIEW --- */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="border-b border-white/10 p-4"
              >
                <div className="flex justify-between items-center mb-4 px-2">
                  <h4 className="text-gold font-bold text-sm tracking-widest uppercase">የአልበም ዝርዝር</h4>
                  <button onClick={() => setIsExpanded(false)} className="text-white/50 hover:text-white">
                    <ChevronDown size={20} />
                  </button>
                </div>
                <div className="flex flex-col gap-1 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                  {playlist.map((track, index) => (
                    <button 
                      key={track.id}
                      onClick={() => playTrack(index)}
                      className={`flex items-center justify-between p-3 rounded-xl transition-colors text-left ${
                        currentTrackIndex === index ? 'bg-gold/10 text-gold' : 'hover:bg-white/5 text-white/70'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {currentTrackIndex === index && isPlaying ? (
                          <Disc3 size={16} className="animate-spin text-gold" />
                        ) : (
                          <span className="text-xs w-4 text-center">{track.id}</span>
                        )}
                        <span className="font-ethiopic font-medium">{track.title}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* --- MAIN PLAYER BAR --- */}
          <div className="p-2 md:p-3 flex items-center justify-between gap-2 md:gap-4">
            
            {/* Left: Track Info & Spinning Vinyl */}
            <div className="flex items-center gap-3 w-1/3 md:w-auto">
              <div 
                className="relative w-12 h-12 md:w-14 md:h-14 rounded-full bg-black border-2 border-gold/40 flex items-center justify-center overflow-hidden shrink-0 cursor-pointer"
                onClick={() => setIsExpanded(!isExpanded)}
              >
                <div className={`absolute inset-1 rounded-full bg-[url('/card.png')] bg-cover ${isPlaying ? 'animate-[spin_4s_linear_infinite]' : ''}`}></div>
                <div className="absolute w-3 h-3 bg-gold rounded-full z-10 shadow-[0_0_5px_rgba(0,0,0,0.8)]"></div>
              </div>

              <div className="hidden sm:flex flex-col overflow-hidden">
                <p className="text-sm md:text-base font-bold text-white whitespace-nowrap overflow-hidden text-ellipsis max-w-[120px] md:max-w-[180px] font-ethiopic">
                  {currentTrack.title}
                </p>
                <p className="text-xs text-white/50 truncate">ዘማሪ መምህር ይትባረክ ተጸኝ</p>
              </div>
            </div>

            {/* Center: Playback Controls */}
            <div className="flex items-center gap-3 md:gap-5">
              <button onClick={prevTrack} className="text-white/50 hover:text-white transition-colors">
                <SkipBack size={20} />
              </button>
              
              <button 
                onClick={togglePlay}
                className="w-12 h-12 md:w-14 md:h-14 bg-gold text-[#0B1B3D] rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(250,204,21,0.6)] hover:scale-105 active:scale-95 transition-all"
              >
                {isPlaying ? <Pause size={24} /> : <Play size={24} className="ml-1" />}
              </button>
              
              <button onClick={nextTrack} className="text-white/50 hover:text-white transition-colors">
                <SkipForward size={20} />
              </button>
            </div>

            {/* Right: Playlist Toggle */}
            <div className="flex items-center justify-end w-1/3 md:w-auto pr-2">
              <button 
                onClick={() => setIsExpanded(!isExpanded)}
                className={`p-3 rounded-full transition-colors ${isExpanded ? 'bg-gold text-[#0B1B3D]' : 'bg-white/10 text-gold hover:bg-white/20'}`}
              >
                <ListMusic size={20} />
              </button>
            </div>
          </div>

          {/* --- REAL-TIME PROGRESS BAR --- */}
          <div className="px-4 pb-3 flex items-center gap-3">
            <span className="text-[10px] text-white/50 font-mono w-8 text-right">
              {formatTime(progress)}
            </span>
            
            <div 
              onClick={handleSeek}
              className="h-1.5 bg-white/10 rounded-full flex-grow relative cursor-pointer group"
            >
              <div 
                className="absolute left-0 top-0 h-full bg-gold rounded-full"
                style={{ width: `${progressPercentage}%` }}
              >
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full shadow-[0_0_10px_#FACC15] opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
            </div>
            
            <span className="text-[10px] text-white/50 font-mono w-8">
              {formatTime(duration)}
            </span>
          </div>

        </div>
      </motion.div>
    </>
  );
}
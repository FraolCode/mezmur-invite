import Navbar from './components/Navbar';
import Hero from './components/Hero';
import EventDetails from './components/EventDetails';
import Timeline from './components/Timeline';
import ArtistAlbum from './components/ArtistAlbum';
import AudioPlayer from './components/AudioPlayer';

function App() {
  return (
    <div className="min-h-screen bg-[#0B1B3D]">
      
      {/* FIXED BACKGROUND */}
      <div 
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/bg.png')" }}
      >
        <div className="fixed inset-0 bg-[#0B1B3D]/60"></div>
      </div>

      {/* MAIN SCROLLING CONTENT */}
      <div className="relative z-10 flex flex-col min-h-screen pb-32">
        <Navbar />
        
        {/* SECTION 1: HERO */}
        <section id="home">
          <Hero />
        </section>

        {/* SECTION 2: EVENT DETAILS */}
        <section id="event-details">
          <EventDetails />
        </section>

        {/* SECTION 3: TIMELINE */}
        <section id="timeline">
          <Timeline />
        </section>

        {/* SECTION 4 & 5: ARTIST & ALBUM */}
        {/* We wrap them so the Navbar can scroll to either the Artist or the Album specifically */}
        <section id="artist" className="w-full">
          <ArtistAlbum />
        </section>
        
        {/* This invisible div acts as a scroll target for the "አልበም" (Album) link so it scrolls slightly further down to the album cover */}
        <div id="album" className="h-1"></div>

      </div>

      <AudioPlayer />
    </div>
  );
}

export default App;
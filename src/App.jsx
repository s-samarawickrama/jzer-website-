import React from 'react';
import './index.css';

// Hooks
import { useMouseEffects } from './hooks/useMouseEffects';

// Common Components
import Cursor from './components/common/Cursor';
import Snowfall from './components/common/Snowfall';
import Background from './components/common/Background';
import ChristmasGiftPopup from './components/common/ChristmasGiftPopup';

// Layout Components
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

// Section Components
import Hero from './components/sections/Hero';
import Offers from './components/sections/Offers';
import FounderStory from './components/sections/FounderStory';
import Services from './components/sections/Services';
import Gallery from './components/sections/Gallery';
import TikTokTeaser from './components/sections/TikTokTeaser';
import Testimonials from './components/sections/Testimonials';
import Contact from './components/sections/Contact';

function App() {
  // Initialize custom mouse effects and interactions
  useMouseEffects();

  return (
    <>
      <Cursor />
      
      {/* Background Layers */}
      <Background />
      <div className="vig"></div>
      <div className="amb"></div>

      {/* Main Page Content */}
      <div id="page">
        <Hero />
        <Offers />
        <FounderStory />
        <Services />
        <Gallery />
        <TikTokTeaser />
        <Testimonials />
        <Contact />
        <Footer />
      </div>

      {/* Atmospheric Snowfall, Offers Popup & Top Navigation (Root level for crisp iOS/Safari compositing) */}
      <Snowfall />
      <ChristmasGiftPopup />
      <Navbar />
    </>
  );
}

export default App;

import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BrandStrip from './components/BrandStrip';
import ReelsShowcase from './components/ReelsShowcase';
import Services from './components/Services';
import PhotoGallery from './components/PhotoGallery';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <main>
        <Hero />
        <BrandStrip />
        <ReelsShowcase />
        <Services />
        <PhotoGallery />
        <Contact />
      </main>
    </div>
  );
}

export default App;

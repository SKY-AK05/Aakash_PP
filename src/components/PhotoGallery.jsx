import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Import local assets
import gallery1 from '../assets/gallery1.jpg';
import gallery2 from '../assets/gallery2.jpg';
import gallery3 from '../assets/gallery3.jpg';
import gallery4 from '../assets/gallery4.jpg';
import gallery5 from '../assets/gallery5.jpg';
import gallery6 from '../assets/gallery6.jpg';
import gallery7 from '../assets/gallery7.jpg';
import gallery8 from '../assets/gallery8.jpg';
import gallery9 from '../assets/gallery9.jpg';

// Local Data
const LOCAL_PHOTOS = [
  { id: 1, url: gallery1, width: 800, height: 1200 },
  { id: 2, url: gallery2, width: 800, height: 800 },
  { id: 3, url: gallery3, width: 800, height: 1100 },
  { id: 4, url: gallery4, width: 800, height: 900 },
  { id: 5, url: gallery5, width: 800, height: 1300 },
  { id: 6, url: gallery6, width: 800, height: 1000 },
  { id: 7, url: gallery7, width: 800, height: 1150 },
  { id: 8, url: gallery8, width: 800, height: 850 },
  { id: 9, url: gallery9, width: 800, height: 1250 },
];

const GalleryItem = ({ photo, index }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative mb-6 break-inside-avoid w-full inline-block group cursor-pointer"
    >
      <div className="relative overflow-hidden rounded-2xl bg-white/5 transition-all duration-500 shadow-lg group-hover:shadow-2xl group-hover:shadow-brand-red/10 group-hover:-translate-y-1">
        {/* Placeholder Shimmer */}
        {!isLoaded && (
          <div className="absolute inset-0 z-10 animate-pulse bg-white/10" />
        )}
        
        <motion.img
          src={photo.url}
          alt={`Gallery item ${photo.id}`}
          loading="lazy"
          onLoad={() => setIsLoaded(true)}
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className={`w-full h-auto object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ 
            aspectRatio: `${photo.width} / ${photo.height}`,
            display: 'block'
          }}
        />

        {/* Subtle Overlay on Hover */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        
        {/* Corner Indicator */}
        <div className="absolute top-4 right-4 text-[10px] font-mono tracking-widest text-white/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          00{photo.id} / ARCHIVE
        </div>
      </div>
    </motion.div>
  );
};

const PhotoGallery = () => {
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    // Randomly select 6 and shuffle
    const shuffled = [...LOCAL_PHOTOS]
      .sort(() => Math.random() - 0.5)
      .slice(0, 6);
    setPhotos(shuffled);
  }, []);

  return (
    <section id="gallery" className="py-32 bg-black relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-orange/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-6 relative z-10">
        <header className="mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-4"
          >
            <span className="w-12 h-[1px] bg-brand-red" />
            <span className="text-brand-red font-mono text-sm tracking-widest uppercase">Visual Narrative</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-heading mb-6 tracking-tighter text-white uppercase"
          >
            MOMENTS <span className="text-gray-600">CAPTURED</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-xl text-gray-400 text-lg leading-relaxed"
          >
            A curated collection of visual experiments and cinematic captures directly from my project assets.
          </motion.p>
        </header>

        {/* Masonry Layout Container */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
          <AnimatePresence mode="popLayout">
            {photos.map((photo, index) => (
              <GalleryItem key={photo.id} photo={photo} index={index} />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default PhotoGallery;

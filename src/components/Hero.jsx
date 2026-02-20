import React from 'react';
import { motion } from 'framer-motion';
import HeroImage from '../assets/your-image.jpg';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Red Glow Behind Person */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[700px] bg-gradient-radial from-red-600/60 via-red-600/30 to-transparent rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center min-h-screen py-20">
          
          {/* Left Side - Name */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-left"
          >
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-2" style={{ fontFamily: 'Fruktur, cursive' }}>
              HEY, I'M
            </h2>
            <h1 className="text-6xl md:text-8xl font-bold text-red-600 leading-tight" style={{ fontFamily: 'Fruktur, cursive' }}>
              AAKASH K.
            </h1>
          </motion.div>

          {/* Center - Person Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="flex items-center justify-center"
          >
            {/* Replace this src with your person image */}
            <img 
              src={HeroImage} 
              alt="Aakash K" 
              className="w-full max-w-md h-auto object-contain"
            />
          </motion.div>

          {/* Right Side - Description */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-left space-y-6"
          >
            <div className="inline-block px-4 py-2 border border-red-600/50 rounded-full">
              <span className="text-xs uppercase font-semibold text-red-600 tracking-wider">
                Video Editor & Content Strategist
              </span>
            </div>
            <p className="text-gray-400 text-lg leading-relaxed">
              I craft high-impact <span className="text-white font-bold">Shorts & Reels</span> that 
              stop the scroll and drive massive engagement.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;

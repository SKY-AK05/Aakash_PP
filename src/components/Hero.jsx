import React from 'react';
import { motion } from 'framer-motion';
import HeroImage from '../assets/your-image0.jpg';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Animated Background Gradient Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.4, 0.6, 0.4],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[800px] bg-gradient-radial from-red-600/50 via-red-900/20 to-transparent rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1.1, 1, 1.1],
          opacity: [0.2, 0.35, 0.2],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[30%] left-[20%] w-[300px] h-[300px] bg-gradient-radial from-orange-600/30 via-transparent to-transparent rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.15, 0.3, 0.15],
        }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute bottom-[20%] right-[15%] w-[250px] h-[250px] bg-gradient-radial from-red-500/25 via-transparent to-transparent rounded-full blur-3xl"
      />

      {/* Subtle Noise/Grain Overlay */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjc1IiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIiBmaWx0ZXI9InVybCgjYSkiIG9wYWNpdHk9IjAuMDUiLz48L3N2Zz4=')]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center min-h-screen py-20">
          
          {/* Left Side - Name & Identity */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-left"
          >
            {/* Greeting Line */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-3"
            >
              <span
                className="text-sm uppercase tracking-[0.3em] text-gray-400 font-medium"
                style={{ fontFamily: 'Outfit, sans-serif' }}
              >
                Hey, I'm
              </span>
            </motion.div>

            {/* Name - Large Display Typography */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="leading-[0.9] mb-6"
            >
              <span
                className="block text-7xl md:text-8xl lg:text-9xl font-black text-white"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Aakash
              </span>
              <span
                className="block text-7xl md:text-8xl lg:text-9xl font-black italic bg-gradient-to-r from-red-500 via-red-600 to-orange-500 bg-clip-text text-transparent"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                K.
              </span>
            </motion.h1>

            {/* Decorative Accent Line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="w-20 h-[2px] bg-gradient-to-r from-red-600 to-orange-500 origin-left mb-5"
            />

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="text-gray-500 text-sm uppercase tracking-[0.2em]"
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              Visual Storyteller
            </motion.p>
          </motion.div>

          {/* Center - Person Image with Glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center relative"
          >
            {/* Glow ring behind the image */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="w-[85%] aspect-square rounded-full border border-red-600/20"
              />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                className="w-[95%] aspect-square rounded-full border border-white/5"
              />
            </div>

            <img 
              src={HeroImage} 
              alt="Aakash K" 
              className="w-full max-w-md h-auto object-contain relative z-10 drop-shadow-[0_0_40px_rgba(220,38,38,0.3)]"
            />
          </motion.div>

          {/* Right Side - Description & CTA */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-left space-y-6"
          >
            {/* Role Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 border border-red-600/30 rounded-full bg-red-600/5 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span
                  className="text-xs uppercase font-semibold text-red-400 tracking-wider"
                  style={{ fontFamily: 'Outfit, sans-serif' }}
                >
                  Video Editor & Content Strategist
                </span>
              </div>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.1 }}
              className="text-gray-400 text-lg leading-relaxed"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              I craft high-impact{' '}
              <span className="text-white font-semibold">Shorts & Reels</span> that
              stop the scroll and drive massive engagement.
            </motion.p>

            {/* Stats Row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.3 }}
              className="flex gap-8 pt-2"
            >
              <div>
                <span
                  className="text-2xl font-bold text-white"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  50+
                </span>
                <p className="text-xs text-gray-500 mt-1 uppercase tracking-wider" style={{ fontFamily: 'Outfit, sans-serif' }}>Projects</p>
              </div>
              <div className="w-px bg-white/10" />
              <div>
                <span
                  className="text-2xl font-bold text-white"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  1M+
                </span>
                <p className="text-xs text-gray-500 mt-1 uppercase tracking-wider" style={{ fontFamily: 'Outfit, sans-serif' }}>Views</p>
              </div>
              <div className="w-px bg-white/10" />
              <div>
                <span
                  className="text-2xl font-bold text-white"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  20+
                </span>
                <p className="text-xs text-gray-500 mt-1 uppercase tracking-wider" style={{ fontFamily: 'Outfit, sans-serif' }}>Clients</p>
              </div>
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.5 }}
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-3 mt-4 group"
              >
                <span
                  className="px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white text-sm font-semibold uppercase tracking-wider rounded-full hover:from-red-500 hover:to-red-600 transition-all duration-300 hover:shadow-[0_0_30px_rgba(220,38,38,0.4)]"
                  style={{ fontFamily: 'Outfit, sans-serif' }}
                >
                  Let's Work Together
                </span>
                <span className="w-10 h-10 rounded-full border border-red-600/50 flex items-center justify-center group-hover:bg-red-600/20 transition-all duration-300">
                  <svg className="w-4 h-4 text-red-500 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </a>
            </motion.div>
          </motion.div>

        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-gray-600" style={{ fontFamily: 'Outfit, sans-serif' }}>
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-1.5 rounded-full bg-red-500" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;

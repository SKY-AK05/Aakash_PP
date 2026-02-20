import React from 'react';
import { motion } from 'framer-motion';

const BrandStrip = () => {
  const softwares = [
    "Adobe Premiere Pro",
    "Adobe After Effects",
    "Adobe Photoshop",
    "Davinci Resolve",
    "CapCut Desktop",
    "Audition",
    "Lightroom"
  ];

  const skills = [
    "Visual Storytelling",
    "Short-form Editing",
    "Personal Branding",
    "Color Grading",
    "Sound Design",
    "Motion Graphics",
    "Narrative Pacing"
  ];

  const MarqueeRow = ({ items, direction = 1 }) => {
    return (
      <div className="relative flex overflow-hidden py-6 select-none">
        {/* Side Fades */}
        <div className="absolute left-0 top-0 bottom-0 w-20 md:w-40 bg-linear-to-r from-black to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-20 md:w-40 bg-linear-to-l from-black to-transparent z-10" />
        
        <motion.div
          animate={{
            x: direction > 0 ? [0, -1035] : [-1035, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex flex-nowrap gap-16 md:gap-24 whitespace-nowrap"
        >
          {[...items, ...items, ...items].map((item, index) => (
            <span
              key={index}
              className="text-xl md:text-2xl font-medium text-gray-400/80 hover:text-white transition-all duration-300 tracking-tight"
            >
              {item}
            </span>
          ))}
        </motion.div>
      </div>
    );
  };

  return (
    <section className="py-24 bg-black overflow-hidden border-y border-white/5">
      <div className="container mx-auto px-6">
        {/* Softwares Section */}
        <div className="mb-24">
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center text-4xl md:text-6xl font-heading font-extrabold mb-10 text-white tracking-tighter"
          >
            Softwares
          </motion.h3>
          <MarqueeRow items={softwares} direction={1} />
        </div>

        {/* Editing Skills Section */}
        <div>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center text-4xl md:text-6xl font-heading font-extrabold mb-10 text-white tracking-tighter"
          >
            Editing Skills
          </motion.h3>
          <MarqueeRow items={skills} direction={-1} />
        </div>
      </div>
    </section>
  );
};

export default BrandStrip;

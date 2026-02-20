import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';

const Projects = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const reels = [
    {
      id: 1,
      title: "Visual Reel #1",
      category: "Dynamic Transitions",
      thumbnail: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1974&auto=format&fit=crop",
      description: "Fast-paced edits focused on dynamic transitions that solve real-world problems."
    },
    {
      id: 2,
      title: "Visual Reel #2",
      category: "Cinematic Storytelling",
      thumbnail: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2071&auto=format&fit=crop",
      description: "Engaging narrative-driven content with cinematic color grading."
    },
    {
      id: 3,
      title: "Visual Reel #3",
      category: "Product Showcase",
      thumbnail: "https://images.unsplash.com/photo-1551817958-20c0ac1a4cc5?q=80&w=2070&auto=format&fit=crop",
      description: "High-impact product reveals with smooth motion graphics."
    },
    {
      id: 4,
      title: "Visual Reel #4",
      category: "Social Media Content",
      thumbnail: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=2071&auto=format&fit=crop",
      description: "Viral-ready shorts optimized for maximum engagement."
    }
  ];

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  const paginate = (newDirection) => {
    setDirection(newDirection);
    setCurrentIndex((prevIndex) => {
      if (newDirection === 1) {
        return (prevIndex + 1) % reels.length;
      }
      return prevIndex === 0 ? reels.length - 1 : prevIndex - 1;
    });
  };

  // Auto-play carousel
  useEffect(() => {
    const timer = setInterval(() => {
      paginate(1);
    }, 5000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const getVisibleReels = () => {
    const visible = [];
    for (let i = -1; i <= 1; i++) {
      const index = (currentIndex + i + reels.length) % reels.length;
      visible.push({ ...reels[index], offset: i });
    }
    return visible;
  };

  return (
    <section id="projects" className="py-24 bg-black relative overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-2">
            My Recent <span className="text-red-600">Edits</span>
          </h2>
        </motion.div>

        {/* Carousel Container */}
        <div className="relative h-[600px] flex items-center justify-center">
          {/* Visible Cards */}
          <div className="relative w-full max-w-6xl h-full flex items-center justify-center">
            {getVisibleReels().map((reel) => (
              <motion.div
                key={reel.id}
                initial={{ scale: 0.8, opacity: 0.5 }}
                animate={{
                  x: `${reel.offset * 110}%`,
                  scale: reel.offset === 0 ? 1 : 0.85,
                  opacity: reel.offset === 0 ? 1 : 0.4,
                  zIndex: reel.offset === 0 ? 10 : 1
                }}
                transition={{ duration: 0.5 }}
                className="absolute w-full max-w-sm"
              >
                <div className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 shadow-2xl">
                  {/* Thumbnail */}
                  <div className="relative aspect-[9/16] group cursor-pointer">
                    <img
                      src={reel.thumbnail}
                      alt={reel.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-red-600 flex items-center justify-center">
                        <Play className="w-8 h-8 text-white fill-white ml-1" />
                      </div>
                    </div>
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-red-600 text-white text-xs font-semibold rounded-full">
                        {reel.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 bg-gray-900">
                    <h3 className="text-xl font-bold text-white mb-2">{reel.title}</h3>
                    <p className="text-gray-400 text-sm">{reel.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={() => paginate(-1)}
            className="absolute left-4 z-20 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
          <button
            onClick={() => paginate(1)}
            className="absolute right-4 z-20 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-2 mt-8">
          {reels.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setDirection(index > currentIndex ? 1 : -1);
                setCurrentIndex(index);
              }}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentIndex ? 'bg-red-600 w-8' : 'bg-gray-600'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

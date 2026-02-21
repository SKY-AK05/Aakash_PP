import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const ReelsShowcase = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [selectedReel, setSelectedReel] = useState(null);

  // Example YouTube Shorts embed URLs (replace with your actual videos)
  const reels = [
    {
      id: 1,
      title: "Dynamic Transitions",
      videoUrl: "https://www.youtube.com/embed/V4CRamjT2jI?autoplay=1&mute=1&controls=1&modestbranding=1&rel=0&cc_load_policy=0&iv_load_policy=3",
      thumbnail: "https://img.youtube.com/vi/V4CRamjT2jI/maxresdefault.jpg",
      category: "Editing Style"
    },
    {
      id: 2,
      title: "Cinematic Storytelling",
      videoUrl: "https://www.youtube.com/embed/KeDsUTPGXiI?autoplay=1&mute=1&controls=1&modestbranding=1&rel=0&cc_load_policy=0&iv_load_policy=3",
      thumbnail: "https://img.youtube.com/vi/KeDsUTPGXiI/maxresdefault.jpg",
      category: "Narrative"
    },
    {
      id: 3,
      title: "Product Showcase",
      videoUrl: "https://www.youtube.com/embed/kLiSjdu4iDc?autoplay=1&mute=1&controls=1&modestbranding=1&rel=0&cc_load_policy=0&iv_load_policy=3",
      thumbnail: "https://img.youtube.com/vi/kLiSjdu4iDc/maxresdefault.jpg",
      category: "Commercial"
    },
    {
      id: 4,
      title: "Social Media Content",
      videoUrl: "https://www.youtube.com/embed/V4CRamjT2jI?autoplay=1&mute=1&controls=1&modestbranding=1&rel=0&cc_load_policy=0&iv_load_policy=3",
      thumbnail: "https://img.youtube.com/vi/V4CRamjT2jI/maxresdefault.jpg",
      category: "Viral Content"
    },
    {
      id: 5,
      title: "Brand Campaign",
      videoUrl: "https://www.youtube.com/embed/KeDsUTPGXiI?autoplay=1&mute=1&controls=1&modestbranding=1&rel=0&cc_load_policy=0&iv_load_policy=3",
      thumbnail: "https://img.youtube.com/vi/KeDsUTPGXiI/maxresdefault.jpg",
      category: "Branding"
    },
    {
      id: 6,
      title: "Event Highlight",
      videoUrl: "https://www.youtube.com/embed/kLiSjdu4iDc?autoplay=1&mute=1&controls=1&modestbranding=1&rel=0&cc_load_policy=0&iv_load_policy=3",
      thumbnail: "https://img.youtube.com/vi/kLiSjdu4iDc/maxresdefault.jpg",
      category: "Event"
    },
    {
      id: 7,
      title: "Tutorial Series",
      videoUrl: "https://www.youtube.com/embed/V4CRamjT2jI?autoplay=1&mute=1&controls=1&modestbranding=1&rel=0&cc_load_policy=0&iv_load_policy=3",
      thumbnail: "https://img.youtube.com/vi/V4CRamjT2jI/maxresdefault.jpg",
      category: "Education"
    },
    {
      id: 8,
      title: "Behind The Scenes",
      videoUrl: "https://www.youtube.com/embed/KeDsUTPGXiI?autoplay=1&mute=1&controls=1&modestbranding=1&rel=0&cc_load_policy=0&iv_load_policy=3",
      thumbnail: "https://img.youtube.com/vi/KeDsUTPGXiI/maxresdefault.jpg",
      category: "BTS"
    },
    {
      id: 9,
      title: "Client Work",
      videoUrl: "https://www.youtube.com/embed/kLiSjdu4iDc?autoplay=1&mute=1&controls=1&modestbranding=1&rel=0&cc_load_policy=0&iv_load_policy=3",
      thumbnail: "https://img.youtube.com/vi/kLiSjdu4iDc/maxresdefault.jpg",
      category: "Commercial"
    }
  ];

  return (
    <>
      <section className="py-16 bg-black">
        <div className="container mx-auto px-6">
          {/* Header */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white">
              MY RECENT EDITS <span className="text-gray-500">[{reels.length}]</span>
            </h2>
          </div>

          {/* Scrollable Gallery */}
          <div className="relative py-8">
            <div className="flex gap-8 overflow-x-auto overflow-y-visible pb-6 py-10 scrollbar-hide">
              {reels.map((reel, index) => (
                <motion.div
                  key={reel.id}
                  onMouseEnter={() => {
                    setHoveredIndex(index);
                    const iframe = document.getElementById(`reel-iframe-${reel.id}`);
                    if (iframe) {
                      iframe.contentWindow.postMessage('{"event":"command","func":"unMute","args":""}', '*');
                    }
                  }}
                  onMouseLeave={() => {
                    setHoveredIndex(null);
                    const iframe = document.getElementById(`reel-iframe-${reel.id}`);
                    if (iframe) {
                      iframe.contentWindow.postMessage('{"event":"command","func":"mute","args":""}', '*');
                    }
                  }}
                  onClick={() => setSelectedReel(reel)}
                  animate={{
                    scale: hoveredIndex === index ? 1.05 : 1,
                    opacity: hoveredIndex === null ? 1 : hoveredIndex === index ? 1 : 0.5
                  }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="shrink-0 cursor-pointer relative overflow-visible"
                  style={{ transformOrigin: 'center center' }}
                >
                  <div
                    className={`relative rounded-lg overflow-hidden group ${
                      hoveredIndex === index ? 'ring-4 ring-red-600' : ''
                    }`}
                  >
                    {/* Thumbnail with 9:16 aspect ratio */}
                    <div className="w-64 aspect-9/16 bg-gray-900 relative">
                      <div className="absolute inset-0">
                        <iframe
                          id={`reel-iframe-${reel.id}`}
                          src={`${reel.videoUrl}&controls=0&loop=1&enablejsapi=1&origin=${window.location.origin}&playlist=${reel.videoUrl.split('/embed/')[1].split('?')[0]}`}
                          className="w-full h-full pointer-events-none scale-110"
                          style={{ border: 0 }}
                          allow="autoplay; encrypted-media"
                          title={reel.title}
                        />
                      </div>
                      
                      {/* Category Badge */}
                      <div className="absolute top-3 left-3">
                        <span className="px-3 py-1 bg-red-600/90 backdrop-blur-sm text-white text-xs font-semibold rounded-full">
                          {reel.category}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {selectedReel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
            onClick={() => setSelectedReel(null)}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedReel(null)}
              className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors z-10"
              aria-label="Close"
            >
              <X className="w-6 h-6 text-white" />
            </button>

            {/* Video Container */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md mx-auto"
            >
              {/* 9:16 aspect ratio container */}
              <div className="aspect-9/16 bg-black rounded-lg overflow-hidden shadow-2xl">
                <iframe
                  src={selectedReel.videoUrl}
                  title={selectedReel.title}
                  className="w-full h-full"
                  style={{ border: 0 }}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              {/* Title */}
              <div className="mt-4 text-center">
                <h3 className="text-white text-xl font-bold">{selectedReel.title}</h3>
                <p className="text-gray-400 text-sm mt-1">{selectedReel.category}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </>
  );
};

export default ReelsShowcase;

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
  const cardsRef = useRef([]);
  const sectionRef = useRef(null);

  const services = [
    {
      id: 1,
      title: "Short Form Video",
      description: "High-impact edits for Instagram Reels, YouTube Shorts, and TikTok. Fast-paced, attention-grabbing content optimized for social media algorithms.",
      gradient: "from-red-500 to-orange-500"
    },
    {
      id: 2,
      title: "Long Form Video",
      description: "Cinematic YouTube videos, podcasts, interviews, and vlogs. Storytelling-driven edits that keep viewers engaged from start to finish.",
      gradient: "from-orange-500 to-red-600"
    }
  ];

  useEffect(() => {
    const cards = cardsRef.current;
    
    // First card is visible with tilt
    gsap.set(cards[0], {
      x: 0,
      y: 0,
      rotation: -6
    });

    // Second card starts completely hidden to the right with tilt
    gsap.set(cards[1], {
      x: '120%',
      y: 0,
      rotation: 6
    });

    // Second card slides in from right ONLY after section is in view
    gsap.to(cards[1], {
      x: 0,
      rotation: 6,  // Keep the tilt when it arrives
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",  // Animation starts when section reaches top of viewport
        end: "+=800",      // Takes 800px of scrolling to complete
        scrub: 1,
        pin: true,         // Pin the section while animating
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative py-32 bg-black overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <div className="space-y-6">
            <h2 className="text-5xl md:text-6xl font-bold text-white leading-tight">
              What I can do{' '}
              <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
                for You
              </span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed max-w-xl">
              I craft engaging video content that tells your story and connects with your audience. 
              From concept to final cut, I bring creative vision and technical expertise to every project, 
              helping brands and creators stand out in the digital landscape.
            </p>
          </div>

          {/* Right Content - Stacked Cards */}
          <div className="relative h-[500px] lg:h-[550px]">
            <div className="relative w-full h-full">
              {services.map((service, index) => (
                <div
                  key={service.id}
                  ref={(el) => (cardsRef.current[index] = el)}
                  className="absolute inset-0 w-full transition-all duration-300 hover:scale-105 hover:rotate-0 hover:-translate-y-3 hover:z-50 cursor-pointer group"
                  style={{
                    zIndex: index + 1,
                    willChange: 'transform'
                  }}
                >
                  <div className={`
                    h-full rounded-2xl p-6 md:p-8
                    bg-gradient-to-br ${service.gradient}
                    shadow-2xl
                    backdrop-blur-sm
                    border border-white/10
                    flex flex-col justify-between
                    transition-shadow duration-300
                    group-hover:shadow-[0_20px_60px_rgba(255,77,0,0.4)]
                  `}>
                    <div>
                      <div className="inline-block px-3 py-1 bg-black/20 backdrop-blur-sm rounded-full text-white/80 text-xs font-medium mb-4">
                        0{service.id}
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
                        {service.title}
                      </h3>
                      <p className="text-gray-800 text-sm md:text-base leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-2 text-gray-900 font-semibold group-hover:gap-4 transition-all text-sm">
                      <span>Learn more</span>
                      <svg 
                        className="w-4 h-4 transition-transform group-hover:translate-x-1" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-red-600/5 rounded-full blur-3xl pointer-events-none" />
    </section>
  );
};

export default Services;

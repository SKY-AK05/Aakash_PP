import React from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
             <p className="text-brand-orange font-bold uppercase tracking-widest text-sm mb-6 flex items-center gap-2">
               <span className="w-8 h-[1px] bg-brand-orange" />
               Behind the Designs
             </p>
             <h2 className="text-5xl md:text-6xl mb-8 leading-tight">
               Shaping Experiences That Make Life <span className="gradient-text italic">Simpler</span>
             </h2>
             <div className="w-20 h-2 bg-linear-to-r from-brand-orange to-brand-red rounded-full" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
             <p className="text-xl text-gray-300 mb-8 leading-relaxed">
               I'm a product designer focused on building clean, intuitive interfaces that solve real-world problems. My approach is rooted in simplicity, accessibility, and high emotional resonance.
             </p>
             <p className="text-gray-400 mb-10 leading-relaxed">
               With over a decade of experience in creative direction, I lead teams to deliver world-class brand identities and digital products that leave a lasting impact.
             </p>
             
             <div className="flex gap-8 items-center">
                <button className="gradient-bg px-8 py-3 rounded-full font-bold">
                  Let’s Build Something Together
                </button>
                <div className="flex flex-col">
                  <span className="text-2xl font-bold">12+</span>
                  <span className="text-xs text-gray-500 uppercase font-bold tracking-tighter">Years Exp.</span>
                </div>
             </div>
          </motion.div>
        </div>

        {/* Philosophy Cards */}
        <div className="mt-24 grid md:grid-cols-3 gap-8">
           {[
             { title: 'Simplicity', desc: 'Focusing on what truly matters, removing the unnecessary to uncover the soul of the product.' },
             { title: 'Impact', desc: 'Every pixel and interaction should serve a purpose and create a meaningful connection.' },
             { title: 'Innovation', desc: 'Pushing boundaries of technology and design to create futuristic yet familiar experiences.' }
           ].map((card, i) => (
             <motion.div
               key={card.title}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.2 }}
               className="glass p-10 rounded-[40px] hover:border-brand-orange transition-colors group"
             >
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-brand-orange/20 transition-colors">
                  <Plus className="text-brand-orange" />
                </div>
                <h3 className="text-2xl mb-4 italic">{card.title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm">
                  {card.desc}
                </p>
             </motion.div>
           ))}
        </div>
      </div>
    </section>
  );
};

export default About;

import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <section id="contact" className="py-32 bg-black text-white relative overflow-hidden">
      {/* Background Theme Glows */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-brand-red/10 blur-[150px] -z-0 rounded-full translate-y-1/2 translate-x-1/2" />
      <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-brand-orange/5 blur-[100px] -z-0 rounded-full -translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Thematic Header */}
        <div className="mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-6"
          >
            <span className="w-12 h-[1px] bg-brand-red" />
            <span className="text-brand-red font-mono text-sm tracking-widest uppercase">Get In Touch</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-7xl md:text-[12rem] font-heading font-extrabold tracking-tighter leading-[0.85]"
          >
            LET'S <span className="text-brand-red">CONNECT.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-24">
          {/* Left Column - Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-5 space-y-12"
          >
            <p className="text-gray-400 text-lg leading-relaxed max-w-sm font-body">
              Ready to take your content to the next level? Drop a message and let's create something legendary together.
            </p>

            <div className="space-y-8 font-body">
              <div className="group cursor-pointer">
                <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-1">Email</p>
                <p className="text-xl md:text-2xl font-medium group-hover:text-brand-red transition-colors">hello@aakashk.com</p>
              </div>
              <div className="group cursor-pointer">
                <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-1">Socials</p>
                <div className="flex gap-6 mt-2">
                    {['Instagram', 'Twitter', 'LinkedIn'].map((social) => (
                        <span key={social} className="text-sm font-medium hover:text-brand-orange transition-colors underline underline-offset-4 decoration-white/10 hover:decoration-brand-orange">
                            {social}
                        </span>
                    ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Themed Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-7"
          >
            <form className="space-y-10 font-body">
              {/* Name Row */}
              <div className="space-y-6">
                <label className="text-xs font-bold uppercase tracking-widest text-brand-red">01. What's your name?</label>
                <div className="grid grid-cols-2 gap-8">
                  <input 
                    type="text" 
                    placeholder="First Name"
                    className="w-full bg-transparent border-b border-white/10 py-4 focus:border-brand-red transition-all outline-hidden text-lg placeholder:text-gray-700"
                  />
                  <input 
                    type="text" 
                    placeholder="Last Name"
                    className="w-full bg-transparent border-b border-white/10 py-4 focus:border-brand-red transition-all outline-hidden text-lg placeholder:text-gray-700"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-6">
                <label className="text-xs font-bold uppercase tracking-widest text-brand-red">02. Your Email</label>
                <input 
                  type="email" 
                  placeholder="email@example.com"
                  className="w-full bg-transparent border-b border-white/10 py-4 focus:border-brand-red transition-all outline-hidden text-lg placeholder:text-gray-700"
                />
              </div>

              {/* Message */}
              <div className="space-y-6">
                <label className="text-xs font-bold uppercase tracking-widest text-brand-red">03. Tell me about your project</label>
                <textarea 
                  rows="4"
                  placeholder="Hey Aakash, I have a vision for..."
                  className="w-full bg-transparent border-b border-white/10 py-4 focus:border-brand-red transition-all outline-hidden text-lg resize-none placeholder:text-gray-700"
                />
              </div>

              {/* Submit Button - Themed */}
              <div className="pt-10">
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="relative group overflow-hidden bg-brand-red text-white text-[11px] font-bold tracking-[0.25em] px-14 py-5 uppercase rounded-full shadow-lg shadow-brand-red/20"
                >
                  <span className="relative z-10">Send Message</span>
                  <div className="absolute inset-0 bg-brand-orange translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>

        {/* Footer */}
        <div className="mt-40 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-mono text-gray-500 uppercase tracking-widest">
            <div className="flex gap-8">
                <span>© {new Date().getFullYear()} Aakash K Archive</span>
                <span className="hidden md:inline text-gray-800">|</span>
                <span className="hidden md:inline">Based in NY</span>
            </div>
            <button 
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="hover:text-brand-red transition-colors flex items-center gap-2"
            >
                BACK TO TOP <span className="text-sm">↑</span>
            </button>
        </div>
      </div>
    </section>
  );
};

export default Contact;

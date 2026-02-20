import { motion } from 'framer-motion';

const Navbar = () => {
  const navLinks = [
    { name: 'Edits', href: '#Edits' },
    { name: 'Service', href: '#service' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-8 py-4 bg-black/80 backdrop-blur-md border-b border-white/5">
      <div className="container mx-auto flex justify-between items-center">
        
        {/* Left - Nav Links */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-8"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}
        </motion.div>

        {/* Center - Logo/Name */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute left-1/2 -translate-x-1/2 text-white font-bold text-lg tracking-wider"
        >
          Aakash
        </motion.div>

        {/* Right - CTA */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <a href="#connect" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">
            Let's Connect
          </a>
        </motion.div>

      </div>
    </nav>
  );
};

export default Navbar;

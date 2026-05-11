import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Início", href: "#" },
    { name: "Sobre Nós", href: "#features" },
    { name: "Cursos", href: "#courses" },
    { name: "Contato", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#0F0F0F]/95 backdrop-blur-md shadow-sm border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <a href="#" className="flex-shrink-0 flex items-center">
              <img 
                src="https://i.postimg.cc/vHTrg8P0/Chat-GPT-Image-11-05-2026-11-47-34.png" 
                alt="DK Treinamentos Logo" 
                className="h-10 md:h-12 w-auto"
              />
            </a>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium uppercase tracking-widest text-gray-400 hover:text-[#FFD700] transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              className="bg-[#FFD700] hover:bg-yellow-400 text-black px-6 py-2.5 font-bold uppercase text-xs tracking-widest transition-all shadow-md flex items-center gap-2"
            >
              <Phone className="w-4 h-4" />
              <span>Solicitar Orçamento</span>
            </a>
          </div>

          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-400 hover:text-[#FFD700] transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0F0F0F] border-t border-white/10"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-3 text-sm font-medium uppercase tracking-widest text-gray-400 hover:text-[#FFD700] hover:bg-white/5 transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

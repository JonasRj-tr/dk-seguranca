import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Bot, X, Instagram, MessageCircle } from "lucide-react";

export function AiAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpenedBefore, setHasOpenedBefore] = useState(false);

  useEffect(() => {
    // Automatically open the assistant after 5 seconds
    const timer = setTimeout(() => {
      if (!hasOpenedBefore) {
        setIsOpen(true);
        setHasOpenedBefore(true);
      }
    }, 5000);

    return () => clearTimeout(timer);
  }, [hasOpenedBefore]);

  return (
    <div className="fixed bottom-24 right-6 z-40 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="bg-[#151515] rounded-none shadow-2xl w-72 mb-4 overflow-hidden border border-[#FFD700]/30"
          >
            <div className="bg-[#0A0A0A] p-4 flex justify-between items-center text-[#FFD700] border-b border-white/10">
              <div className="flex items-center gap-2">
                <Bot className="w-5 h-5" />
                <span className="font-bold text-[11px] uppercase tracking-widest">DK Assistant IA</span>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="hover:text-white p-1 transition-colors"
                aria-label="Fechar assistente"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 bg-[#151515] border-b border-white/5">
              <p className="text-[10px] text-gray-400 leading-relaxed uppercase tracking-widest">
                Olá! 👋 Sou a assistente virtual da <strong>DK Treinamentos</strong>. 
                Temos ótimos cursos para o seu currículo de Operador de Empilhadeira e muito mais.
                <br /><br />
                Para suporte rápido, fale conosco pelo WhatsApp ou acompanhe nossas redes!
              </p>
            </div>
            <div className="p-3 bg-[#0A0A0A] flex flex-col gap-2">
              <a 
                href="https://wa.me/5565999766837" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full text-[10px] uppercase tracking-widest bg-[#25D366]/10 border border-[#25D366]/30 hover:bg-[#25D366] text-[#25D366] hover:text-white py-2 flex items-center gap-2 justify-center transition-all font-bold"
              >
                <MessageCircle className="w-4 h-4" />
                Chamar no WhatsApp
              </a>
              <a 
                href="https://instagram.com/dktreinamentos" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full text-[10px] uppercase tracking-widest bg-pink-500/10 border border-pink-500/30 hover:bg-pink-500 text-pink-500 hover:text-white py-2 flex items-center gap-2 justify-center transition-all font-bold"
              >
                <Instagram className="w-4 h-4" />
                Seguir no Instagram
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Button to toggle manual opening if closed */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            onClick={() => setIsOpen(true)}
            className="bg-[#FFD700] text-black w-14 h-14 flex items-center justify-center rounded-full shadow-[0_0_20px_rgba(255,215,0,0.4)] hover:scale-110 transition-transform"
            title="Abrir Assistente"
          >
            <Bot className="w-6 h-6" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

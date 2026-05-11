import { motion } from "motion/react";
import { ArrowRight, ShieldCheck } from "lucide-react";

export function Hero() {
  return (
    <div className="relative pt-20 pb-16 md:pt-32 md:pb-24 overflow-hidden bg-[#0A0A0A] min-h-[90vh] flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1542128962-9d50ad7a13d8?q=80&w=2070&auto=format&fit=crop"
          alt="Segurança no Trabalho"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/80 to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 mb-6"
          >
            <span className="inline-block px-3 py-1 bg-[#FFD700]/10 border border-[#FFD700]/30 text-[#FFD700] text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" />
              Especialistas em Segurança do Trabalho
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-[0.9] mb-6 text-white"
          >
            Capacitação Profissional de <span className="text-[#FFD700]">Excelência</span>
            <br />
            <span className="text-gray-400 font-black text-3xl md:text-5xl mt-4 block">
              Para o seu Sucesso.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-gray-400 mb-10 leading-relaxed max-w-lg"
          >
            A DK Treinamentos oferece cursos de normas regulamentadoras e operação de máquinas pesadas. Garanta seu certificado com melhor valor e rápida duração.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#courses"
              className="bg-[#FFD700] hover:bg-yellow-400 text-black font-black uppercase text-xs tracking-widest px-8 py-4 transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#FFD700]/20"
            >
              Ver Nossos Cursos
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="https://wa.me/5565999766837"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#151515] hover:bg-[#1A1A1A] text-white border border-white/10 px-8 py-4 font-black uppercase text-xs tracking-widest transition-all flex items-center justify-center gap-2"
            >
              Falar no WhatsApp
            </a>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ duration: 0.5, delay: 0.6 }}
             className="mt-16 pt-8 border-t border-white/10 flex gap-8 items-center text-[10px] uppercase tracking-widest font-bold text-gray-500"
          >
             <div className="flex flex-col">
                <span className="text-white text-2xl font-black italic">100%</span>
                <span>Alinhado às Normas</span>
             </div>
             <div className="flex flex-col">
                <span className="text-[#FFD700] text-2xl font-black italic">+ EAD</span>
                <span>Presenciais & Online</span>
             </div>
             <div className="flex flex-col">
                <span className="text-white text-2xl font-black italic">Rápido</span>
                <span>Certificado Garantido</span>
             </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

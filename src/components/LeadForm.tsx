import { motion } from "motion/react";
import { Send } from "lucide-react";
import { useState } from "react";

export function LeadForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Normally you'd send this to an API or webhook.
    // For now we'll show a success state and invite them to WhatsApp.
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-[#0A0A0A] border-t border-white/10 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3">
        <div className="w-96 h-96 bg-[#FFD700] rounded-full blur-[100px] opacity-10"></div>
      </div>
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3">
        <div className="w-80 h-80 bg-[#FFD700] rounded-full blur-[100px] opacity-10"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-[#151515] border-l-4 border-[#FFD700] p-8 md:p-12 shadow-2xl relative z-10 mx-auto max-w-3xl"
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black uppercase tracking-tighter text-white mb-4">Tem interesse em se especializar?</h2>
            <p className="text-gray-400">Deixe seus dados e um de nossos consultores (Robson Duques) entrará em contato com uma oferta especial.</p>
          </div>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-[10px] font-bold uppercase tracking-widest text-[#FFD700] mb-2">Nome Completo</label>
                  <input 
                    type="text" 
                    id="name" 
                    required 
                    className="w-full bg-[#0A0A0A] border border-white/10 p-3 text-sm text-white focus:border-[#FFD700] outline-none transition-colors focus:ring-0"
                    placeholder="Seu nome"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-[10px] font-bold uppercase tracking-widest text-[#FFD700] mb-2">WhatsApp</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    required 
                    className="w-full bg-[#0A0A0A] border border-white/10 p-3 text-sm text-white focus:border-[#FFD700] outline-none transition-colors focus:ring-0"
                    placeholder="(XX) XXXXX-XXXX"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="course" className="block text-[10px] font-bold uppercase tracking-widest text-[#FFD700] mb-2">Curso de Interesse</label>
                <select 
                  id="course" 
                  className="w-full bg-[#0A0A0A] border border-white/10 p-3 text-sm text-white focus:border-[#FFD700] outline-none transition-colors focus:ring-0"
                >
                  <option>Selecione um curso...</option>
                  <option>Operador de Empilhadeira</option>
                  <option>NR 31 - Agricultura e Pecuária</option>
                  <option>NR 33 - Espaços Confinados</option>
                  <option>Combo Máquinas Pesadas</option>
                  <option>CIPA</option>
                  <option>Outros</option>
                </select>
              </div>
              <button 
                type="submit" 
                className="w-full bg-white text-black font-black uppercase text-xs tracking-widest hover:bg-[#FFD700] py-4 transition-all flex items-center justify-center gap-2 mt-4"
              >
                Quero receber mais informações
                <Send className="w-5 h-5" />
              </button>
            </form>
          ) : (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-8"
            >
              <div className="w-16 h-16 bg-[#0A0A0A] border border-[#FFD700] text-[#FFD700] rounded-sm flex items-center justify-center mx-auto mb-4">
                <Send className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-black uppercase tracking-tighter text-white mb-2">Dados enviados!</h3>
              <p className="text-gray-400 mb-6 font-medium">Enquanto aguarda nosso contato, que tal nos chamar diretamente no WhatsApp?</p>
              <a 
                href="https://wa.me/5565999766837" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white px-8 py-3 font-black uppercase text-xs tracking-widest transition-colors shadow-[0_10px_30px_rgba(37,211,102,0.2)]"
              >
                Ir para o WhatsApp
              </a>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

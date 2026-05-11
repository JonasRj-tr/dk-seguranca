import { motion } from "motion/react";
import { CheckCircle2, TrendingUp, Clock, BookOpen } from "lucide-react";

export function Features() {
  const features = [
    {
      icon: <CheckCircle2 className="w-5 h-5 text-[#FFD700]" />,
      title: "Certificado Incluso",
      description: "Todos os nossos cursos possuem certificação reconhecida e válida em todo o território nacional.",
    },
    {
      icon: <Clock className="w-5 h-5 text-[#FFD700]" />,
      title: "Rápida Duração",
      description: "Conteúdos diretos e práticos para você se capacitar e logo ingressar ou se realocar no mercado.",
    },
    {
      icon: <TrendingUp className="w-5 h-5 text-[#FFD700]" />,
      title: "Ótima Média Salarial",
      description: "Profissionais qualificados, como Operadores de Empilhadeira e Máquinas Pesadas, têm grande procura e ótimos salários.",
    },
    {
      icon: <BookOpen className="w-5 h-5 text-[#FFD700]" />,
      title: "100% EAD ou Presencial",
      description: "Flexibilidade total. Oferecemos treinamentos presenciais em Cuiabá & Várzea Grande, e também opções EAD.",
    },
  ];

  return (
    <section id="features" className="py-24 bg-[#0F0F0F] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter text-white mb-4">
            Por que escolher a <span className="text-[#FFD700]">DK Treinamentos?</span>
          </h2>
          <p className="text-lg text-gray-400">
            Somos referência em qualificação e normas regulamentadoras. Prepare-se para as melhores oportunidades do mercado de trabalho.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-[#151515] p-8 border border-white/5 hover:border-[#FFD700]/40 transition-all group"
            >
              <div className="w-12 h-12 flex items-center justify-center bg-[#0A0A0A] border border-[#FFD700] mb-6 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-sm font-bold uppercase group-hover:text-[#FFD700] text-white mb-3">{feature.title}</h3>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest leading-relaxed mt-2">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

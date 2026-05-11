import { motion } from "motion/react";
import { ArrowRight, Tag } from "lucide-react";

export function Courses() {
  const courses = [
    {
      title: "NR 31 - Segurança e Saúde",
      badges: ["Agronegócio", "Norma Regulamentadora"],
      description: "Planejamento e desenvolvimento das atividades da Agricultura, Pecuária, Silvicultura, Exploração Florestal e Aquicultura com a segurança e saúde no trabalho.",
      image: "https://alusolda.com.br/wp-content/uploads/2019/06/nr-31.png", // Agricultural spraying abstract
    },
    {
      title: "Operador de Empilhadeira (Reciclagem)",
      badges: ["EAD", "Cuiabá & Várzea Grande"],
      description: "Curso com rápida duração, valor acessível e certificado incluso. Grande procura por profissionais capacitados e ótima média salarial.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKuuckQ4duMOlcUb1DXGgV0e-Cr4fyaBqh6w&s", // Warehouse / Forklift
    },
    {
      title: "Máquinas Pesadas: Combo Promocional",
      badges: ["Promoção", "Aulas Práticas"],
      description: "Escolha 2 cursos entre Trator Agrícola, Motoniveladora e Retroescavadeira e GANHE O TERCEIRO! Prepare-se para operar os principais maquinários do mercado.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLDXkBDgFgJyLv40Chd6HfJcct1BuhsujoxQ&s", // Tractor/Construction
    },
    {
      title: "NR 33 - Espaços Confinados",
      badges: ["Segurança", "Norma Técnica"],
      description: "Preparar profissionais com sólidos conhecimentos para operar equipamentos de avaliação e controle de riscos em espaços confinados. Emita permissão de entrada com segurança.",
      image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=2000&auto=format&fit=crop", // Confined/Industrial space
    },
    {
      title: "CIPA - Prevenção de Acidentes",
      badges: ["Institucional", "Saúde Ocupacional"],
      description: "Comissão Interna de Prevenção de Acidentes (CIPA) é essencial. O objetivo é prevenir acidentes de trabalho e promover a saúde dos funcionários. Obrigatório em empresas a partir de 50 funcionários no varejo.",
      image: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?q=80&w=2000&auto=format&fit=crop", // Team meeting/safety
    }
  ];

  return (
    <section id="courses" className="py-24 bg-[#0A0A0A] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white mb-4">
              Nossos <span className="text-[#FFD700]">Cursos e Treinamentos</span>
            </h2>
            <p className="text-lg text-gray-400">
              Formações robustas, baseadas nas exigências do mercado para garantir a sua segurança e empregabilidade.
            </p>
          </div>
          <a
            href="https://wa.me/5565999766837"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 md:mt-0 hidden md:flex items-center gap-2 text-[#FFD700] text-[10px] uppercase font-bold tracking-widest hover:underline transition-all"
          >
            Falar com um consultor
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-[#151515] flex flex-col hover:-translate-y-2 transition-transform duration-300 border border-white/5 hover:border-[#FFD700]/40 group"
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={course.image} 
                  alt={course.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#151515] to-transparent"></div>
                <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                  {course.badges.map((badge, bIdx) => (
                    <span key={bIdx} className="bg-[#FFD700]/10 border border-[#FFD700]/20 text-[#FFD700] text-[10px] font-bold uppercase tracking-widest px-2 py-1 flex items-center gap-1">
                      {bIdx === 0 && <Tag className="w-3 h-3" />}
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-sm font-bold uppercase group-hover:text-[#FFD700] text-white mb-3">{course.title}</h3>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest leading-relaxed mb-6 flex-grow">
                  {course.description}
                </p>
                <a
                  href={`https://wa.me/5565999766837?text=Olá,%20tenho%20interesse%20no%20curso%20de%20${encodeURIComponent(course.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-white/5 hover:bg-[#FFD700] text-gray-300 hover:text-black font-black uppercase text-[10px] tracking-widest py-3 transition-colors flex items-center justify-center gap-2 mt-4"
                >
                  Garantir Vaga
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

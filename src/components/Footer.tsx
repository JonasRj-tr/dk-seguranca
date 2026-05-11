import { Instagram, Facebook, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/10 text-gray-500 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 border-b border-white/10 pb-12 mb-8">
          
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-6">
              <img 
                src="https://i.postimg.cc/vHTrg8P0/Chat-GPT-Image-11-05-2026-11-47-34.png" 
                alt="DK Treinamentos Logo" 
                className="h-12 w-auto grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
              />
            </div>
            <p className="text-sm">
              Especialistas em Segurança e Saúde no Trabalho. Formando os melhores profissionais com foco em Normas Regulamentadoras e Máquinas Pesadas.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-white text-[10px] uppercase font-bold tracking-widest mb-6">Contato</h3>
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#FFD700] shrink-0 mt-0.5" />
              <div>
                <p className="text-gray-400">Robson Duques</p>
                <a href="https://wa.me/5565999766837" className="hover:text-[#FFD700] transition-colors block text-sm mt-1">(65) 99976-6837</a>
                <a href="https://wa.me/5565996500529" className="hover:text-[#FFD700] transition-colors block text-sm mt-1">(65) 99650-0529</a>
              </div>
            </div>
            <div className="flex items-start gap-3 pt-4">
              <MapPin className="w-5 h-5 text-[#FFD700] shrink-0 mt-0.5" />
              <p className="text-sm border-t border-white/10 pt-2 text-gray-400">
                Atendimento em Cuiabá & Várzea Grande, e EAD para todo Brasil.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-white text-[10px] uppercase font-bold tracking-widest mb-6">Redes Sociais</h3>
            <p className="text-sm mb-4 text-gray-400">Siga a DK Treinamentos para ficar por dentro das novidades e conteúdos de segurança.</p>
            <div className="flex gap-4">
              <a href="https://instagram.com/dktreinamentos" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-sm border border-white/10 bg-[#0A0A0A] flex items-center justify-center hover:bg-[#FFD700] hover:text-black transition-all text-gray-400 border-[#FFD700]/30">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://facebook.com/DK-TREINAMENTOS" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-sm border border-white/10 bg-[#0A0A0A] flex items-center justify-center hover:bg-[#FFD700] hover:text-black transition-all text-gray-400 border-[#FFD700]/30">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-[10px] uppercase font-medium tracking-widest">
          <p>© {new Date().getFullYear()} DK Treinamentos. Todos os direitos reservados.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-[#FFD700] transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-[#FFD700] transition-colors">Política de Privacidade</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

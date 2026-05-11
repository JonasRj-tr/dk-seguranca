import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";

export function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Exact 6 seconds splash screen duration
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 6000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050505] overflow-hidden"
        >
           {/* Hazard Stripes - Industrial Effect */}
           <motion.div 
             initial={{ y: "-100%" }}
             animate={{ y: 0 }}
             transition={{ duration: 0.8, ease: "easeOut" }}
             className="absolute top-0 left-0 w-full h-6"
             style={{ 
               backgroundImage: "repeating-linear-gradient(45deg, #FFD700, #FFD700 30px, #000 30px, #000 60px)" 
             }}
           />

           <motion.div 
             initial={{ y: "100%" }}
             animate={{ y: 0 }}
             transition={{ duration: 0.8, ease: "easeOut" }}
             className="absolute bottom-0 left-0 w-full h-6"
             style={{ 
               backgroundImage: "repeating-linear-gradient(45deg, #FFD700, #FFD700 30px, #000 30px, #000 60px)" 
             }}
           />

           <div className="relative flex flex-col items-center">
             {/* Logo Entry */}
             <motion.div
               initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
               animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
               transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
               className="relative"
             >
                <img 
                  src="https://i.postimg.cc/5tGzCD0x/Chat-GPT-Image-11-05-2026-12-27-19.png" 
                  alt="DK Treinamentos Logo" 
                  className="w-64 md:w-80 h-auto"
                />
                
                {/* Laser/Scan Effect */}
                <motion.div
                  initial={{ top: "-10%", opacity: 0 }}
                  animate={{ top: "110%", opacity: [0, 1, 1, 0] }}
                  transition={{ duration: 2, delay: 1.8, ease: "linear" }}
                  className="absolute left-[-10%] w-[120%] h-1 bg-[#FFD700] shadow-[0_0_20px_#FFD700,0_0_40px_#FFD700] z-10"
                />
             </motion.div>
             
             {/* Industrial Loading Sequence */}
             <motion.div
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: 2.5 }}
               className="mt-12 flex flex-col items-center gap-4 w-64"
             >
                <div className="text-[#FFD700] text-[10px] uppercase tracking-[0.3em] font-bold animate-pulse">
                  Calibrando a Segurança...
                </div>
                {/* Progress bar */}
                <div className="w-full h-1 bg-white/10 overflow-hidden relative">
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 3.2, delay: 2.5, ease: "easeInOut" }}
                    className="absolute top-0 left-0 h-full bg-[#FFD700] shadow-[0_0_10px_#FFD700]"
                  />
                </div>
                <div className="w-full flex justify-between text-[8px] text-gray-500 font-mono tracking-widest uppercase mt-1">
                  <span>SYS: ONLINE</span>
                  <span>NR: VERIFICADA</span>
                </div>
             </motion.div>
           </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

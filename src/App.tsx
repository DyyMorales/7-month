/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, ChevronRight, Stars, Sparkles, Calendar, Quote, MoveRight } from 'lucide-react';

const TARGET_NAME = "Chinta Dwi Miranda";

const StarryBackground = () => {
  const stars = useMemo(() => {
    return Array.from({ length: 80 }).map((_, i) => ({
      id: i,
      size: Math.random() * 2 + 1,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      duration: Math.random() * 10 + 20,
    }));
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-[#0f172a] pointer-events-none">
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-[40rem] h-[40rem] bg-pink-500/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-[40rem] h-[40rem] bg-purple-600/10 rounded-full blur-[120px]" />
      
      {/* Decorative large number */}
      <div className="absolute top-48 right-12 text-[20rem] font-black text-white/[0.03] select-none">
        07
      </div>

      {/* Stars */}
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute bg-white rounded-full opacity-30"
          style={{
            width: star.size,
            height: star.size,
            top: star.top,
            left: star.left,
          }}
          animate={{
            opacity: [0.1, 0.4, 0.1],
          }}
          transition={{
            duration: star.duration / 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

const Navigation = ({ current, onNavigate }: { current: number; onNavigate: (i: number) => void }) => {
  const chapters = ["01", "02", "03", "04", "05"];
  return (
    <nav className="fixed top-0 left-0 w-full z-50 p-8 flex justify-between items-center bg-gradient-to-b from-[#0f172a]/80 to-transparent backdrop-blur-[2px]">
      <div className="flex space-x-8 md:space-x-12">
        {chapters.map((num, i) => (
          <button 
            key={num} 
            className="group cursor-pointer text-left focus:outline-none"
            onClick={() => onNavigate(i)}
          >
            <span className={`text-[10px] uppercase tracking-[0.2em] block mb-1 transition-colors ${i === current ? 'text-romance-pink font-bold' : 'text-slate-500 hover:text-slate-300'}`}>
              Chapter {num}
            </span>
            <div className={`h-[2px] transition-all duration-500 ${i === current ? 'w-16 bg-romance-pink shadow-[0_0_10px_rgba(244,114,182,0.8)]' : 'w-12 bg-slate-700 group-hover:bg-slate-500'}`} />
          </button>
        ))}
      </div>
      <div className="text-[10px] tracking-[0.3em] opacity-40 font-sans uppercase hidden md:block">
        7 Months & Counting • 2024
      </div>
    </nav>
  );
};

const PageContainer = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    className="relative z-20 w-full min-h-screen flex flex-col items-center justify-center p-6 text-center pt-32 pb-20"
  >
    {children}
  </motion.div>
);

const Button = ({ onClick, children, className = "", variant = "primary" }: { onClick: () => void; children: React.ReactNode; className?: string; variant?: "primary" | "secondary" }) => (
  <motion.button
    type="button"
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    onClick={onClick}
    className={`px-10 py-4 rounded-full transition-all duration-300 font-sans text-xs font-bold uppercase tracking-[0.25em] flex items-center justify-center gap-3 cursor-pointer select-none relative z-30 ${
      variant === "primary" 
        ? "bg-transparent border-2 border-white/20 hover:border-romance-pink hover:text-romance-pink text-white" 
        : "bg-romance-pink text-white border-2 border-romance-pink shadow-[0_0_20px_rgba(244,114,182,0.3)]"
    } ${className}`}
  >
    {children}
  </motion.button>
);

const PillLabel = ({ children }: { children: React.ReactNode }) => (
  <div className="mb-8 px-5 py-1.5 border border-romance-pink/30 rounded-full bg-romance-pink/5 backdrop-blur-sm inline-block">
    <span className="text-romance-pink text-[10px] tracking-[0.2em] uppercase font-bold">
      {children}
    </span>
  </div>
);

export default function App() {
  const [currentPage, setCurrentPage] = useState(0);

  const nextPage = () => setCurrentPage((prev) => Math.min(prev + 1, 4));

  return (
    <div className="relative min-h-screen font-serif selection:bg-romance-pink selection:text-white">
      <StarryBackground />
      <Navigation current={currentPage} onNavigate={setCurrentPage} />
      
      <AnimatePresence mode="wait">
        {currentPage === 0 && (
          <PageContainer key="landing">
            <PillLabel>Welcome</PillLabel>
            <motion.h1 
              className="text-6xl md:text-9xl mb-8 leading-tight font-black tracking-tighter text-glow"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
            >
              7 Months <br/><span className="italic font-light">With You</span>
            </motion.h1>
            <p className="text-xl md:text-2xl text-slate-300 font-light italic mb-12 max-w-xl">
              Aku punya sesuatu yang spesial untuk kamu temukan hari ini...
            </p>
            <Button onClick={nextPage}>
              Mulai Perjalanan <MoveRight className="w-4 h-4" />
            </Button>
          </PageContainer>
        )}

        {currentPage === 1 && (
          <PageContainer key="reveal">
             <PillLabel>Dedicated To</PillLabel>
            <div className="max-w-3xl px-4">
              <motion.h1
                initial={{ opacity: 0, letterSpacing: "0.5em" }}
                animate={{ opacity: 1, letterSpacing: "0.1em" }}
                transition={{ duration: 1.5 }}
                className="text-5xl md:text-8xl font-black text-white text-glow mb-8"
              >
                {TARGET_NAME} <span className="text-romance-pink">❤️</span>
              </motion.h1>
              <p className="text-slate-400 text-lg md:text-xl font-sans tracking-wide mb-12">
                Seseorang yang telah mewarnai hari-hariku selama 7 bulan terakhir.
              </p>
              <Button onClick={nextPage} variant="secondary">
                Lanjut ya...
              </Button>
            </div>
          </PageContainer>
        )}

        {currentPage === 2 && (
          <PageContainer key="journey">
            <div className="max-w-5xl w-full px-4">
              <PillLabel>The Chapters</PillLabel>
              <motion.h2 
                className="text-4xl md:text-6xl mb-12 font-black italic"
              >
                Momen Berharga
              </motion.h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                {[
                  { month: "Month 01", title: "Awal Kenal", desc: "Awal dari segalanya.", icon: <Sparkles className="w-5 h-5" /> },
                  { month: "Month 03", title: "Mulai Dekat", desc: "Membangun kenyamanan.", icon: <Heart className="w-5 h-5" /> },
                  { month: "Month 05", title: "Banyak Cerita", desc: "Memahami lebih dalam.", icon: <Calendar className="w-5 h-5" /> },
                  { month: "Month 07", title: "Bersamamu ❤️", desc: "Hari ini & selamanya.", icon: <Stars className="w-5 h-5" /> },
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.2 }}
                    viewport={{ once: true }}
                    className="glass-card p-8 rounded-2xl text-left hover:border-romance-pink/40 transition-colors group"
                  >
                    <div className="text-romance-pink mb-6 transform group-hover:scale-110 transition-transform origin-left">{item.icon}</div>
                    <h4 className="text-[10px] uppercase tracking-[0.3em] text-slate-500 mb-2 font-bold">{item.month}</h4>
                    <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                    <p className="text-sm text-slate-400 font-sans leading-relaxed">{item.desc}</p>
                  </motion.div>
                ))}
              </div>

              <Button onClick={nextPage} className="mx-auto">
                Masih ada lagi...
              </Button>
            </div>
          </PageContainer>
        )}

        {currentPage === 3 && (
          <PageContainer key="thanks">
            <div className="max-w-3xl px-6">
              <PillLabel>Heart-to-Heart</PillLabel>
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="space-y-12 relative"
              >
                <Quote className="absolute -top-12 -left-12 w-32 h-32 text-white/[0.03] -rotate-12 pointer-events-none" />
                <div className="space-y-8 text-2xl md:text-4xl font-light italic text-slate-200 leading-[1.6]">
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                    "Terima kasih ya… <br className="hidden md:block"/> sudah bertahan selama 7 bulan ini."
                  </motion.p>
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}>
                    "Terima kasih sudah tetap ada, meskipun keadaan tidak selalu mudah."
                  </motion.p>
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.5 }} className="text-romance-pink">
                    "Aku mungkin belum sempurna, tapi aku selalu berusaha untuk kamu ❤️"
                  </motion.p>
                </div>
              </motion.div>
              
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 5 }} className="mt-16">
                <Button onClick={nextPage} variant="secondary">
                  Last Chapter
                </Button>
              </motion.div>
            </div>
          </PageContainer>
        )}

        {currentPage === 4 && (
          <PageContainer key="love">
            <div className="flex flex-col items-center">
              <PillLabel>The Climax</PillLabel>
              
              <motion.div
                initial={{ scale: 0, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", bounce: 0.5, duration: 1 }}
                className="mb-12 relative"
              >
                 <div className="absolute inset-0 bg-romance-pink/20 blur-3xl rounded-full scale-150 animate-pulse" />
                <Heart className="w-40 h-40 text-romance-pink fill-romance-pink relative z-10 drop-shadow-[0_0_30px_rgba(244,114,182,0.6)]" />
              </motion.div>

              <div className="space-y-6 mb-16">
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="text-6xl md:text-9xl font-black text-glow tracking-tighter"
                >
                  Aku Sayang Kamu <br/><span className="text-romance-pink">Chinta ❤️</span>
                </motion.h1>
                <motion.p
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                   transition={{ delay: 1.5 }}
                   className="text-xl md:text-3xl text-slate-400 font-light italic"
                >
                  Aku ingin tetap sama kamu... lebih lama lagi.
                </motion.p>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.5 }}
                className="flex flex-col items-center gap-8"
              >
                <button 
                  onClick={() => setCurrentPage(0)}
                  className="text-[10px] uppercase font-sans tracking-[0.4em] text-cyan-400 hover:text-romance-pink transition-colors px-12 py-5 border border-cyan-400/20 rounded-full hover:border-romance-pink/40 hover:bg-romance-pink/5 active:scale-95 duration-300"
                >
                  Ulangi Perjalanan
                </button>
              </motion.div>
            </div>
            
            {/* Ambient Heart rain */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
               {Array.from({ length: 15 }).map((_, i) => (
                 <motion.div
                  key={i}
                  initial={{ top: -50, left: `${Math.random() * 100}%`, opacity: 0 }}
                  animate={{ top: "110%", opacity: [0, 0.4, 0.4, 0], rotate: 360, x: [0, Math.random() * 100 - 50, 0] }}
                  transition={{ duration: Math.random() * 8 + 5, repeat: Infinity, delay: Math.random() * 10 }}
                  className="absolute text-romance-pink/10"
                 >
                   <Heart className="w-6 h-6 fill-current" />
                 </motion.div>
               ))}
            </div>
          </PageContainer>
        )}
      </AnimatePresence>

      {/* Decorative corners */}
      <div className="fixed bottom-12 left-12 w-20 h-20 border-l border-b border-white/10 rounded-bl-3xl opacity-20 hidden md:block" />
      <div className="fixed top-12 right-12 w-20 h-20 border-t border-r border-white/10 rounded-tr-3xl opacity-20 hidden md:block" />
    </div>
  );
}

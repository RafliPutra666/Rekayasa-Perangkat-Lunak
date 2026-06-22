import { useEffect, useState } from "react";
import { motion, useAnimation } from "motion/react";
import { Heart, Mail, MailOpen, Sparkles } from "lucide-react";

export default function Letter() {
  const [isOpen, setIsOpen] = useState(false);
  const flapControls = useAnimation();
  const letterControls = useAnimation();

  useEffect(() => {
    const sequence = async () => {
      await new Promise((resolve) => setTimeout(resolve, 600));
      setIsOpen(true);
      await flapControls.start({
        rotateX: -180,
        zIndex: 5,
        transition: { duration: 0.8, ease: "easeInOut" },
      });
      await letterControls.start({
        y: 0,
        scale: 1,
        opacity: 1,
        zIndex: 20,
        transition: { type: "spring", stiffness: 80, damping: 15 },
      });
    };
    sequence();
  }, [flapControls, letterControls]);

  return (
    <div className="relative min-h-screen pt-24 pb-20 px-6 bg-[#FFEBF0] overflow-hidden flex flex-col items-center">
      <div className="absolute inset-x-0 top-0 bottom-0 pointer-events-none z-0">
        {[
          { left: "10%", top: "20%", delay: 0.1, scale: 0.7 },
          { left: "85%", top: "15%", delay: 0.5, scale: 1.1 },
          { left: "4%", top: "70%", delay: 1.2, scale: 0.9 },
          { left: "90%", top: "65%", delay: 2.1, scale: 0.8 },
          { left: "20%", top: "85%", delay: 1.6, scale: 1.2 },
          { left: "80%", top: "88%", delay: 0.8, scale: 0.6 },
        ].map((heart, idx) => (
          <motion.div
            key={idx}
            className="absolute text-[#C9748F]"
            style={{ left: heart.left, top: heart.top }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: heart.scale, opacity: [0.15, 0.45, 0.15], y: [0, -15, 0] }}
            transition={{ duration: 4, delay: heart.delay, repeat: Infinity }}
          >
            <Heart className="w-6 h-6 fill-current" />
          </motion.div>
        ))}
      </div>

      <div className="w-full max-w-4xl z-10 flex flex-col items-center space-y-12">
        <div className="text-center space-y-3">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-extrabold text-mauve tracking-tight"
          >
            Untukmu, Pacar aku yang cantik <Mail className="w-8 h-8 text-brand-rose inline ml-2" />
          </motion.h1>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "80px" }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="h-1 bg-brand-rose mx-auto rounded-full"
          />
        </div>

        <div className="relative w-full max-w-2xl flex flex-col items-center justify-center pt-16 pb-4">
          <div className="relative w-full max-w-md h-52 bg-gradient-to-br from-[#E292A6] to-brand-rose rounded-b-2xl shadow-2xl flex items-center justify-center z-10 perspective-1000">
            <motion.div
              style={{
                originY: 0,
                borderTopColor: "#C9748F",
                borderLeftColor: "transparent",
                borderRightColor: "transparent",
                borderBottomColor: "transparent",
                borderBottomWidth: 0,
              }}
              className="absolute top-0 left-0 right-0 h-0 border-t-[110px] border-x-[224px] filter drop-shadow-md z-30 transform-gpu"
              initial={{ rotateX: 0 }}
              animate={flapControls}
            />

            <div className="absolute inset-0 z-15 pointer-events-none">
              <div className="absolute left-0 bottom-0 top-0 w-1/2 bg-gradient-to-tr from-[#C9748F]/95 to-[#E292A6]/50 rounded-bl-2xl"
                style={{ clipPath: "polygon(0 0, 100% 50%, 0 100%)" }} />
              <div className="absolute right-0 bottom-0 top-0 w-1/2 bg-gradient-to-tl from-[#C9748F]/95 to-[#E292A6]/50 rounded-br-2xl"
                style={{ clipPath: "polygon(100% 0, 0 50%, 100% 100%)" }} />
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-brand-rose to-[#D9859A] rounded-b-2xl"
                style={{ clipPath: "polygon(0 100%, 50% 35%, 100% 100%)" }} />
            </div>

            <div className="absolute inset-0 flex items-center justify-center z-12 opacity-95">
              <div className="flex flex-col items-center text-white/90">
                {isOpen ? (
                  <MailOpen className="w-12 h-12 text-white/55 stroke-[1.5]" />
                ) : (
                  <Mail className="w-12 h-12 text-white/55 stroke-[1.5]" />
                )}
                <span className="text-[10px] font-bold tracking-widest mt-1.5 uppercase opacity-60">
                  LOVE POST
                </span>
              </div>
            </div>

            <motion.div
              id="letter-letter-card"
              initial={{ y: 20, scale: 0.95, opacity: 0 }}
              animate={letterControls}
              className="paper-texture absolute bottom-4 w-[92%] mx-auto p-6 md:p-10 rounded-3xl border border-dashed border-[#C9748F] shadow-xl text-neutral-800 z-5 select-text text-left max-h-[80vh] overflow-y-auto bg-[#FFFBFC]"
            >
              <div className="space-y-6">
                <div className="border-b border-[#C9748F]/20 pb-4">
                  <h2 className="text-2xl font-bold italic tracking-tight text-brand-rose">
                    Bae Sayang,
                  </h2>
                </div>

                <div className="space-y-4 text-slate-700 text-sm md:text-base leading-relaxed tracking-wide font-normal">
                  <p>
                    Empat tahun bukanlah waktu yang singkat — dan setiap harinya aku bersyukur memilih kamu.
                  </p>
                  <p>
                    Kamu adalah orang yang membuat hal-hal biasa terasa luar biasa. Tawa kamu, cara kamu peduli, cara kamu ada buat aku di hari-hari yang paling sulit — semua itu membuat aku yakin, kamu memang yang terbaik buat aku.
                  </p>
                  <p>
                    Terima kasih sudah mau berjalan sejauh ini bersamaku. Terima kasih untuk setiap momen, setiap cerita, setiap kenangan yang kita ukir bersama.
                  </p>
                  <p>
                    Aku tidak tahu apa yang ada di depan kita, tapi aku tahu satu hal — aku ingin terus melewatinya sama kamu.
                  </p>
                  <p className="font-bold text-center py-2 text-brand-rose text-base md:text-lg">
                    Happy 4th Anniversary, Sayang
                  </p>
                </div>

                <div className="pt-4 border-t border-[#C9748F]/20 flex justify-between items-center">
                  <div className="text-left font-normal text-xs text-slate-500 italic space-y-1">
                    <span>Semoga kebersamaan kita</span>
                    <br />
                    <span>tumbuh selama-lamanya.</span>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-neutral-500 italic">Pacarmu,</p>
                    <p className="text-lg font-bold text-brand-rose tracking-tight">Rafli Ganteng <Heart className="w-4 h-4 text-brand-rose inline ml-1 fill-brand-rose" /></p>
                  </div>
                </div>

                <div className="flex justify-center pt-4">
                  <div className="relative flex items-center justify-center">
                    <svg
                      viewBox="0 0 100 100"
                      className="w-14 h-14 text-brand-rose drop-shadow-md text-center"
                    >
                      <path
                        fill="currentColor"
                        d="M 50 15 C 30 15 15 30 15 50 C 15 70 30 85 50 85 C 70 85 85 70 85 50 C 85 30 70 15 50 15"
                      />
                      <circle cx="50" cy="50" r="28" fill="none" stroke="#FFF" strokeWidth="1.5" opacity="0.3" />
                      <path
                        fill="#FFF"
                        opacity="0.9"
                        d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                        transform="translate(38, 38) scale(1.1)"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="text-center text-xs text-slate-500 max-w-sm leading-relaxed border-t border-brand-rose/10 pt-4"
        >
          <span className="italic block mb-1">Scroll di dalam surat cinta jika tulisan belum terbaca seluruhnya.</span>
          <span>Selamanya, kamu akan menjadi bagian terindah dari duniaku. <Sparkles className="w-4 h-4 text-brand-rose inline ml-1" /></span>
        </motion.div>
      </div>
    </div>
  );
}

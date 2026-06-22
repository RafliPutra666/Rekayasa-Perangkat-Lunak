import { motion } from "motion/react";
import { Heart, Mail, Sparkles } from "lucide-react";

export default function Letter() {
  return (
    <div className="relative min-h-screen pt-24 pb-20 px-6 bg-[#FFEBF0] overflow-hidden flex flex-col items-center">
      {/* Background Hearts */}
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
        {/* Header */}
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

        {/* Letter Content directly visible */}
        <div className="relative w-full max-w-2xl flex flex-col items-center justify-center py-4">
          <motion.div
            id="letter-letter-card"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.5 }}
            className="paper-texture w-full p-8 md:p-12 rounded-3xl border border-dashed border-[#C9748F] shadow-2xl text-neutral-800 select-text text-left max-h-[80vh] overflow-y-auto bg-[#FFFBFC]"
          >
            <div className="space-y-8">
              <div className="border-b border-[#C9748F]/20 pb-6">
                <h2 className="text-3xl font-bold italic tracking-tight text-brand-rose">
                  Bae Sayang,
                </h2>
              </div>

              <div className="space-y-6 text-slate-700 text-base md:text-lg leading-relaxed tracking-wide font-normal">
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
                <p className="font-bold text-center py-4 text-brand-rose text-xl md:text-2xl pt-8">
                  Happy 4th Anniversary, Sayang <Heart className="w-6 h-6 text-brand-rose inline ml-2 fill-brand-rose" />
                </p>
              </div>

              <div className="pt-8 border-t border-[#C9748F]/20 flex justify-between items-center">
                <div className="text-left font-normal text-sm text-slate-500 italic space-y-1">
                  <span>Semoga kebersamaan kita</span>
                  <br />
                  <span>tumbuh selama-lamanya.</span>
                </div>
                <div className="text-right">
                  <p className="text-sm text-neutral-500 italic">Pacarmu,</p>
                  <p className="text-xl font-bold text-brand-rose tracking-tight">Rafli Ganteng <Heart className="w-5 h-5 text-brand-rose inline ml-1 fill-brand-rose" /></p>
                </div>
              </div>

              <div className="flex justify-center pt-6">
                <div className="relative flex items-center justify-center">
                  <div className="w-16 h-16 bg-brand-rose/10 rounded-full flex items-center justify-center">
                    <Heart className="w-8 h-8 text-brand-rose fill-brand-rose" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Footer info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="text-center text-xs text-slate-500 max-w-sm leading-relaxed border-t border-brand-rose/10 pt-6"
        >
          <span>Selamanya, kamu akan menjadi bagian terindah dari duniaku. <Sparkles className="w-4 h-4 text-brand-rose inline ml-1" /></span>
        </motion.div>
      </div>
    </div>
  );
}

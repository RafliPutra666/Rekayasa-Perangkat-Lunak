import { motion } from "motion/react";
import { Link } from "react-router-dom";
import FloatingPetals from "../components/FloatingPetals";
import { ArrowRight, Calendar, Heart, Music, Mail, Image, Sparkles, Star, Camera } from "lucide-react";

export default function Landing() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 18,
      },
    },
  };

  return (
    <div className="relative min-h-screen pt-20 flex items-center justify-center p-6 bg-gradient-to-b from-[#FFF0F3] to-[#FFE4EC] overflow-hidden">
      {/* Decorative ambient background lights */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-pink-soft/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-rose/10 rounded-full blur-3xl pointer-events-none" />

      {/* Floating Petals Component */}
      <FloatingPetals />

      {/* Hero Container with split screen desktop view */}
      <motion.div
        className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center px-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Left Side: Text and Intro */}
        <div className="lg:col-span-7 space-y-6 md:space-y-8 text-center lg:text-left">
          {/* Animated Pill Badge */}

          {/* Large Heading "Rafli & Lia" */}
          <div className="space-y-3">
            <motion.h1
              variants={itemVariants}
              className="hero-text text-6xl sm:text-7xl md:text-8xl lg:text-[100px] font-extrabold tracking-tight text-slate-900 leading-tight"
            >
              Our Bae
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg md:text-xl text-slate-500 font-medium max-w-lg mx-auto lg:mx-0 leading-relaxed"
            >
              Empat tahun aku jalanin hubungan sama kamu, lewati banyak hal. Susah, senang, sedih, tawa, tangis, kita lewatin bersama. I love u sayangku cintaku manisku cantikku pacarrku
            </motion.p>
          </div>

          {/* Action items & date badge */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
          >
            <Link
              id="cta-explore-journey"
              to="/gallery"
              className="px-10 py-5 bg-brand-rose hover:bg-mauve text-white font-bold text-sm rounded-full shadow-2xl shadow-brand-rose/30 transition-all duration-300 transform active:scale-95 group flex items-center gap-2 cursor-pointer"
            >
              <span>Jelajahi Kisah Kita</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <div className="flex flex-col text-center sm:text-left pl-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                Sejak Tanggal
              </span>
              <span className="text-sm font-bold text-slate-700 flex items-center gap-1.5 justify-center sm:justify-start">
                <Calendar className="w-3.5 h-3.5 text-brand-rose" />
                29 Juni 2022
              </span>
            </div>
          </motion.div>

          {/* Counting Card stats/indicator formatted beautifully */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-3 gap-3 max-w-md mx-auto lg:mx-0 pt-6 border-t border-brand-rose/10"
          >
            <div className="text-center bg-white/45 py-2.5 rounded-2xl border border-white/50">
              <p className="text-2xl font-black text-brand-rose">4</p>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Tahun</p>
            </div>
            <div className="text-center bg-white/45 py-2.5 rounded-2xl border border-white/50">
              <p className="text-2xl font-black text-brand-rose">48</p>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Bulan</p>
            </div>
            <div className="text-center bg-white/45 py-2.5 rounded-2xl border border-white/50">
              <p className="text-2xl font-black text-brand-rose">1.461</p>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Hari</p>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Artistic Bento/Teaser Dashboard Grid */}
        <div className="lg:col-span-5 w-full flex flex-col gap-6 justify-center">
          {/* Bento Box 1: Glassmorphic Mini Music Teaser Card */}
          <motion.div
            variants={itemVariants}
            whileHover={{ y: -5 }}
            className="glass p-6 rounded-[32px] shadow-sm flex flex-col gap-5 hover:border-brand-rose/25 transition-all"
          >
            <Link to="/songs" className="block space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center vinyl-disk-spin relative shadow-md">
                  <div className="w-5 h-5 bg-[#C9748F] rounded-full flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h3 className="font-extrabold text-slate-800 text-base">Kau Rumahku</h3>
                    <Music className="w-4 h-4 text-brand-rose animate-bounce" />
                  </div>
                  <p className="text-xs text-slate-500 font-medium italic">Raissa Anggiani</p>
                </div>
              </div>
              <div className="space-y-1">
                <div className="h-1 bg-slate-200/50 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-rose w-2/3 rounded-full"></div>
                </div>
                <div className="flex justify-between text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                  <span>02:45</span>
                  <span>04:12</span>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Bottom Grid: Gallery & Letter Sub-teaser entries */}
          <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
            {/* Gallery Mini Link */}
            <Link
              to="/gallery"
              className="bg-[#FFACC7] hover:bg-[#FFA2BE] rounded-[28px] p-6 relative overflow-hidden shadow-inner flex flex-col justify-between h-[160px] text-white transition-all transform hover:-translate-y-1"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
              <div className="p-2 bg-white/20 backdrop-blur-md rounded-xl w-fit">
                <Camera className="w-6 h-6" />
              </div>
              <div className="z-10">
                <span className="text-[9px] font-bold tracking-widest uppercase text-white/85">Koleksi Foto</span>
                <h4 className="font-bold text-sm tracking-tight flex items-center gap-1 mt-0.5">
                  Galeri Momen
                  <Image className="w-3.5 h-3.5" />
                </h4>
              </div>
            </Link>

            {/* Letter Mini Link */}
            <Link
              to="/letter"
              className="bg-white hover:border-brand-rose/40 rounded-[28px] p-6 flex flex-col justify-between h-[160px] shadow-sm border border-rose-100/70 transition-all transform hover:-translate-y-1"
            >
              <div className="p-2 bg-brand-rose/10 rounded-xl w-fit">
                <Mail className="w-6 h-6 text-brand-rose" />
              </div>
              <div>
                <h4 className="font-bold text-brand-rose text-xs uppercase tracking-wider mb-0.5 flex items-center gap-1.5">
                  Pesan Cinta
                  <Mail className="w-3 h-3" />
                </h4>
                <p className="text-[10px] leading-tight text-slate-500 font-medium line-clamp-3">
                  Kamu adalah orang yang membuat hal-hal biasa terasa luar biasa...
                </p>
              </div>
            </Link>
          </motion.div>

          {/* Long banner statistics or photo grid button */}
          <motion.div
            variants={itemVariants}
            className="bg-[#8B5E6B] text-white rounded-[24px] p-4 flex items-center justify-between px-6 shadow-sm hover:bg-[#744E59] transition-all"
          >
            <Link to="/gallery" className="w-full flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-md font-bold italic tracking-tighter">Album Kenangan</span>
                <span className="text-[9px] font-medium opacity-70 tracking-widest uppercase">Lihat 48 Momen Foto Kita →</span>
              </div>
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full bg-[#FFACC7] border-2 border-[#8B5E6B] flex items-center justify-center">
                  <Star className="w-4 h-4 fill-white" />
                </div>
                <div className="w-8 h-8 rounded-full bg-[#C9748F] border-2 border-[#8B5E6B] flex items-center justify-center">
                  <Heart className="w-4 h-4 fill-white" />
                </div>
                <div className="w-8 h-8 rounded-full bg-white border-2 border-[#8B5E6B] flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-brand-rose" />
                </div>
              </div>
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Decorative Signature at Bottom matching the design requested */}
      <div className="absolute bottom-8 left-6 md:left-12 flex gap-6 items-center opacity-30 z-0">
        <div className="w-16 h-[1px] bg-slate-400" />
        <span className="text-[10px] font-bold tracking-[0.3em] uppercase">Anniversary Edition 2022—2026</span>
      </div>
    </div>
  );
}


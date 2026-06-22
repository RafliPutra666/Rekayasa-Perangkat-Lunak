import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Camera, X, ZoomIn, Heart, Sparkles, Map, Sun, Laugh, Plane, Star, Utensils, Gift } from "lucide-react";

interface PhotoCard {
  id: number;
  caption: string;
  gradient: string;
  icon: React.ReactNode;
  date: string;
  description: string;
  image?: string; // Add image support
}

export default function Gallery() {
  const [activePhoto, setActivePhoto] = useState<PhotoCard | null>(null);

  const photos: PhotoCard[] = [
    {
      id: 1,
      caption: "Hari Pertama",
      gradient: "from-[#FFACC7] via-[#FFD0DD] to-[#FFF0F3]",
      icon: <Sparkles className="w-6 h-6" />,
      date: "22 Juni 2021",
      description: "Awal dari komitmen indah yang menyatukan dua hati kita. Terimakasih sudah memilihku.",
      image: "/assets/photos/first-date.jpg",
    },
    {
      id: 2,
      caption: "Petualangan Kita",
      gradient: "from-[#C9748F] via-[#E28FA2] to-[#FFF0F3]",
      icon: <Map className="w-6 h-6" />,
      date: "14 November 2022",
      description: "Menjelajahi tempat-tempat baru dan menapakkan jejak bersama. Dunia terasa lebih kecil saat aku bersama kamu.",
      image: "/assets/photos/photo_6203872202722488623_y.jpg",
    },
    {
      id: 3,
      caption: "Tertawa Bersama",
      gradient: "from-[#FFB6C1] via-[#FFD1DC] to-[#FFF0F3]",
      icon: <Laugh className="w-6 h-6" />,
      date: "Candid Joy",
      description: "Saat humor receh kita menjadi melodi tawa yang tiada habisnya. Jangan pernah berhenti tertawa.",
      image: "/assets/photos/WhatsApp Image 2026-06-22 at 12.17.02 (1).jpeg",
    },
    {
      id: 4,
      caption: "Konser",
      gradient: "from-[#8B5E6B] via-[#A87986] to-[#FFE4EC]",
      icon: <Sun className="w-6 h-6" />,
      date: "Daily Wonder",
      description: "Melihat senyum manismu dalam kesederhanaan setiap hari adalah kebahagiaanku.",
      image: "/assets/photos/WhatsApp Image 2026-06-22 at 12.17.01.jpeg",
    },
    {
      id: 5,
      caption: "Candid",
      gradient: "from-brand-rose via-[#DA889C] to-[#F5E6D3]",
      icon: <Plane className="w-6 h-6" />,
      date: "Holiday Vibe",
      description: "Menikmati waktu luang jauh dari rutinitas, hanya ada aku dan kamu di sela-sela kesibukan.",
      image: "/assets/photos/WhatsApp Image 2026-06-22 at 12.17.02 (2).jpeg",
    },
    {
      id: 6,
      caption: "Momen Favorit",
      gradient: "from-[#C9748F] via-[#A25F74] to-[#FFF5F6]",
      icon: <Star className="w-6 h-6" />,
      date: "Unforgettable",
      description: "Detik-detik berharga yang selalu terukir abadi. Terimakasih sudah membuat setiap hari bermakna.",
      image: "/assets/photos/WhatsApp Image 2026-06-22 at 12.17.03.jpeg",
    },
    {
      id: 7,
      caption: "Date Night",
      gradient: "from-[#FFC0CB] via-[#E2A6B4] to-[#F5E6D3]",
      icon: <Utensils className="w-6 h-6" />,
      date: "Anniversary Eve",
      description: "Makan malam romantis diselimuti cahaya lilin hangat dan percakapan mendalam tentang masa depan.",
      image: "/assets/photos/WhatsApp Image 2026-06-22 at 12.17.03 (1).jpeg",
    },
    {
      id: 8,
      caption: "Kejutan Kecil",
      gradient: "from-[#E3A3B4] via-[#FFE4EC] to-[#FFFDF7]",
      icon: <Gift className="w-6 h-6" />,
      date: "Happy Gift",
      description: "Tanda perhatian sederhana yang selalu sukses membuat hati berbunga. Kamu tahu cara membahagiakanku.",
      image: "/assets/photos/WhatsApp Image 2026-06-22 at 12.17.03 (2).jpeg",
    },
    {
      id: 9,
      caption: "Dan Seterusnya",
      gradient: "from-[#8B5E6B] via-[#B37E8C] to-[#FFFDF7]",
      icon: <Heart className="w-6 h-6" />,
      date: "To Infinity & Beyond",
      description: "Ribuan lembaran buku kisah kita yang siap ditulis di tahun-tahun mendatang. Aku mencintaimu.",
      image: "/assets/photos/WhatsApp Image 2026-06-22 at 12.17.01 (1).jpeg",
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 px-6 bg-[#FFF0F3]">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Header Section */}
        <div className="text-center space-y-3">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-extrabold text-mauve tracking-tight flex items-center justify-center gap-3"
          >
            Momen Kita <Camera className="w-8 h-8 text-brand-rose" />
          </motion.h1>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "80px" }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="h-1 bg-brand-rose mx-auto rounded-full"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-slate-500 max-w-md mx-auto text-sm leading-relaxed"
          >
            Kumpulan sedikit dari banyaknya foto bahagia pelengkap petualangan manis kita berdua sepanjang 4 tahun yang luar biasa ini.
          </motion.p>
        </div>

        {/* Dynamic Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {photos.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              whileHover={{ y: -8 }}
              onClick={() => setActivePhoto(photo)}
              className="group relative h-80 rounded-3xl overflow-hidden shadow-md shadow-brand-rose/5 cursor-pointer border border-white/60"
            >
              {photo.image ? (
                <img
                  src={photo.image}
                  alt={photo.caption}
                  className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
                />
              ) : (
                <div
                  className={`w-full h-full bg-gradient-to-tr ${photo.gradient} flex flex-col items-center justify-center p-6 text-center transition-all duration-300 group-hover:brightness-95`}
                >
                  <div className="w-14 h-14 bg-white/80 rounded-full flex items-center justify-center text-brand-rose shadow-sm group-hover:scale-110 transition-transform">
                    {photo.icon}
                  </div>
                  <div className="mt-4 pointer-events-none">
                    <span className="text-xs text-mauve/60 font-mono tracking-wider">
                      {photo.date}
                    </span>
                  </div>
                </div>
              )}

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-mauve/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <div className="text-white space-y-1 transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="inline-flex items-center gap-1.5 text-xs text-pink-soft font-semibold">
                    <ZoomIn className="w-3.5 h-3.5" />
                    <span>Klik untuk memperbesar</span>
                  </div>
                  <h3 className="font-bold text-lg tracking-tight">
                    {photo.caption}
                  </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal Overlay */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            id="lightbox-container"
            className="fixed inset-0 z-50 flex items-center justify-center bg-mauve/80 backdrop-blur-md p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 cursor-default"
              onClick={() => setActivePhoto(null)}
            />

            <motion.div
              id="lightbox-content-card"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", stiffness: 260, damping: 25 }}
              className="relative w-full max-w-xl max-h-[90vh] bg-white rounded-3xl overflow-hidden shadow-2xl z-10 border border-white/20"
            >
              <button
                id="lightbox-close"
                onClick={() => setActivePhoto(null)}
                className="absolute top-4 right-4 z-20 p-2.5 bg-white/75 hover:bg-white text-mauve hover:text-brand-rose rounded-full transition-colors cursor-pointer shadow-md"
              >
                <X className="w-5 h-5" />
              </button>

              {activePhoto.image ? (
                <img
                  src={activePhoto.image}
                  alt={activePhoto.caption}
                  className="w-full h-80 object-cover"
                />
              ) : (
                <div
                  className={`w-full h-72 bg-gradient-to-tr ${activePhoto.gradient} flex items-center justify-center text-white`}
                >
                  <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30">
                    {activePhoto.icon}
                  </div>
                </div>
              )}

              <div className="p-6 md:p-8 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase font-bold tracking-widest text-[#B35873] bg-pink-soft/20 px-3 py-1 rounded-full border border-brand-rose/10 flex items-center gap-1">
                    <Heart className="w-3 h-3 fill-brand-rose text-brand-rose" />
                    {activePhoto.date}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-mauve tracking-tight">
                  {activePhoto.caption}
                </h2>
                <p className="text-sm text-slate-500 leading-relaxed font-light">
                  {activePhoto.description}
                </p>
                {!activePhoto.image && (
                  <div className="pt-2 text-[10px] text-slate-400 font-mono italic">
                    * Tip: Simpan foto Anda di folder `public/assets/photos/` dan perbarui path foto di kode ini.
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}


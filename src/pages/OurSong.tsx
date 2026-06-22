import React from "react";
import { motion } from "motion/react";
import { Music, Play, Pause, Heart, Home, Music2, Gem, Sparkles } from "lucide-react";
import { useMusic } from "../context/MusicContext";

interface Song {
  id: number;
  title: string;
  artist: string;
  note: string;
  accentBg: string; // Tailwind class
  accentText: string; // Tailwind hex color for inline style
  featured?: boolean;
  url: string; // Add url for playback
  icon: React.ReactNode;
}

export default function OurSong() {
  const { playingId, togglePlay } = useMusic();

  const songs: Song[] = [
    {
      id: 1,
      title: "Kau Rumahku",
      artist: "Raissa Anggiani",
      note: "Karena kamu adalah rumah terbaik bagiku tempat pulang ternyaman.",
      accentBg: "bg-[#FFACC7]/10 border-[#FFACC7]/30",
      accentText: "#FFACC7",
      url: "/assets/songs/kau-rumahku.mp3",
      icon: <Home className="w-4 h-4" />,
    },
    {
      id: 2,
      title: "Amin Paling Serius",
      artist: "Sal Priadi & Nadin Amizah",
      note: "Untaian doa yang paling tulus dan serius untuk membersamaimu selamanya.",
      accentBg: "bg-[#C9748F]/10 border-[#C9748F]/40 shadow-md shadow-brand-rose/5",
      accentText: "#C9748F",
      featured: true,
      url: "/assets/songs/amin-paling-serius.mp3",
      icon: <Music2 className="w-4 h-4" />,
    },
    {
      id: 3,
      title: "Aku Milikmu",
      artist: "Dewa 19",
      note: "Sebuah janji setia bahwa selamanya aku adalah milikmu seutuhnya.",
      accentBg: "bg-[#FFACC7]/10 border-[#FFACC7]/30",
      accentText: "#FFACC7",
      url: "/assets/songs/aku-milikmu.mp3",
      icon: <Gem className="w-4 h-4" />,
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 px-6 bg-[#FFF4F7]">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Header Label and Description */}
        <div className="text-center space-y-3">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex py-1.5 px-3 bg-white/60 border border-brand-rose/20 rounded-full text-brand-rose font-semibold text-xs tracking-wider uppercase mb-2"
          >
            Playlist Cinta Kita
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-extrabold text-mauve tracking-tight flex items-center justify-center gap-3"
          >
            Lagu Kita <Music className="w-8 h-8 text-brand-rose" />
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
            Tiga lagu istimewa yang senantiasa menemani perjalanan kita berdua dan mewakili setiap untaian rasa yang terpendam.
          </motion.p>
        </div>

        {/* Floating/Flex cards container matching both desktop flex-row and mobile stack requirements */}
        <div className="flex flex-col md:flex-row items-center md:items-stretch justify-center gap-8 pt-6">
          {songs.map((song, index) => (
            <motion.div
              key={song.id}
              onClick={() => togglePlay(song.id, song.url)}
              className={`song-card-hover group relative w-full max-w-sm flex flex-col justify-between p-8 rounded-3xl border bg-white transition-all duration-300 cursor-pointer ${song.accentBg
                } ${song.featured
                  ? "md:scale-105 border-brand-rose ring-2 ring-brand-rose/10"
                  : "border-slate-100 hover:border-brand-rose/30"
                }`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              whileHover={{ y: -8, boxShadow: "0 20px 40px -15px rgba(201, 116, 143, 0.15)" }}
            >
              {/* Featured Ribbon */}
              {song.featured && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-brand-rose text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-sm flex items-center gap-1">
                  Lagu Utama <Sparkles className="w-3 h-3 fill-white" />
                </span>
              )}

              {/* Vinyl Disk Section */}
              <div className="flex justify-center py-6">
                <div className="relative w-44 h-44 flex items-center justify-center">
                  <div className={`absolute inset-0 bg-black/10 rounded-full blur-md group-hover:blur-lg transition-all ${playingId === song.id ? "scale-110" : ""}`} />

                  <svg
                    viewBox="0 0 100 100"
                    className={`w-40 h-40 drop-shadow-md transition-all duration-1000 ${playingId === song.id ? "vinyl-disk-spin" : ""}`}
                  >
                    <circle cx="50" cy="50" r="48" fill="#1A1A1A" />
                    <circle cx="50" cy="50" r="41" fill="none" stroke="#2D2D2D" strokeWidth="1" />
                    <circle cx="50" cy="50" r="34" fill="none" stroke="#252525" strokeWidth="0.8" />
                    <circle cx="50" cy="50" r="27" fill="none" stroke="#2D2D2D" strokeWidth="1" />
                    <circle cx="50" cy="50" r="20" fill="none" stroke="#222222" strokeWidth="0.8" />
                    <path d="M 15 50 A 35 35 0 0 1 85 50" fill="none" stroke="white" strokeWidth="1" strokeLinecap="round" opacity="0.08" />
                    <path d="M 22 50 A 28 28 0 0 0 78 50" fill="none" stroke="white" strokeWidth="1.2" strokeLinecap="round" opacity="0.06" />
                    <circle cx="50" cy="50" r="14" fill={song.accentText} />
                    <circle cx="50" cy="50" r="11" fill="white" opacity="0.25" />
                    <circle cx="50" cy="50" r="3" fill="#1A1A1A" />
                  </svg>

                  <div className="absolute w-8 h-8 bg-white rounded-full shadow-sm flex items-center justify-center text-brand-rose">
                    {song.icon}
                  </div>
                </div>
              </div>

              {/* Text Info Section */}
              <div className="text-center space-y-3 mt-4">
                <div className="space-y-1">
                  <h3 className={`text-xl font-bold tracking-tight transition-colors duration-200 ${playingId === song.id ? "text-brand-rose" : "text-mauve"}`}>
                    {song.title}
                  </h3>
                  <p className="text-xs text-[#B35873] italic font-medium">
                    {song.artist}
                  </p>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed font-light min-h-[40px] px-3">
                  "{song.note}"
                </p>
              </div>

              {/* Pulsing Staggered Waveform Visualizer */}
              <div className="flex items-end justify-center gap-1 h-8 mt-6">
                {[
                  { delay: "0.2s", heightClass: "h-3" },
                  { delay: "0.4s", heightClass: "h-5" },
                  { delay: "0.1s", heightClass: "h-7" },
                  { delay: "0.5s", heightClass: "h-4" },
                  { delay: "0.3s", heightClass: "h-6" },
                ].map((bar, barIndex) => (
                  <div
                    key={barIndex}
                    className={`w-1.5 rounded-full transition-all duration-300 ${playingId === song.id ? "soundwave-bar" : "opacity-20"}`}
                    style={{
                      height: playingId === song.id ? undefined : "4px",
                      backgroundColor: song.accentText,
                      animationDelay: bar.delay,
                    }}
                  />
                ))}
              </div>

              {/* Interaction Hint */}
              <div className="mt-4 text-center">
                <span className={`inline-flex items-center gap-1 text-[10px] font-medium tracking-wide uppercase transition-colors ${playingId === song.id ? "text-brand-rose" : "text-slate-400"}`}>
                  {playingId === song.id ? <Pause className="w-3 h-3 fill-current" /> : <Play className="w-3 h-3 fill-current" />}
                  {playingId === song.id ? "Sedang Memutar" : "Klik untuk Memutar"}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Spotify / YouTube Music Embed suggestion section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="max-w-lg mx-auto bg-white/50 border border-brand-rose/10 rounded-2xl p-6 text-center shadow-sm space-y-1.5"
        >
          <div className="flex items-center justify-center gap-1 text-xs text-brand-rose font-bold">
            <Heart className="w-4 h-4 fill-brand-rose text-brand-rose" />
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            Semua melodi ini mewakili rindu, rasa bersyukur, dan tekad untuk terus melangkah seiring waktu berlalu. Selamat menikmati piringan lagu spesial kita!
          </p>
        </motion.div>
      </div>
    </div>
  );
}

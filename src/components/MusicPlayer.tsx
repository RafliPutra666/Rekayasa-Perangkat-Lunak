import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Volume2, VolumeX, Heart } from "lucide-react";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [needsInteraction, setNeedsInteraction] = useState(true);

  // Play the music after user interactions
  const handleStart = () => {
    setNeedsInteraction(false);
    if (audioRef.current) {
      audioRef.current.play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((err) => {
          console.log("Auto-play was prevented even with interaction, click the song icon again.", err);
        });
    }
  };

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((err) => {
          console.log("Failed to play audio:", err);
        });
    }
  };

  return (
    <>
      {/* Background Audio Element */}
      <audio
        ref={audioRef}
        // Change the source below to "/assets/songs/background.mp3" once you upload your customized song file!
        src="https://assets.mixkit.co/music/preview/mixkit-tender-love-141.mp3"
        loop
        preload="auto"
      />

      {/* Intro Modal Overlay - Solves Browser Autoplay Restrictions on load */}
      <AnimatePresence>
        {needsInteraction && (
          <motion.div
            id="intro-modal"
            className="fixed inset-0 z-50 flex flex-col items-center justify-center p-6 bg-blush/90 backdrop-blur-xl"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          >
            <div className="max-w-md text-center space-y-8 px-4">
              {/* Spinning / Pulsing Heart Indicator */}
              <motion.div
                className="mx-auto w-16 h-16 bg-brand-rose/10 rounded-full flex items-center justify-center text-brand-rose"
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <Heart className="w-8 h-8 fill-brand-rose animate-pulse" />
              </motion.div>

              <div className="space-y-3">
                <p className="text-sm font-semibold uppercase tracking-widest text-[#B35873]">
                  Selamat Datang di Hari Spesial Kita
                </p>
                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-mauve">
                  Rafli & Lia
                </h1>
                <p className="text-slate-500 text-sm leading-relaxed font-light">
                  Kisah perjalanan cinta empat tahun yang dipenuhi senyuman, tawa, dan komitmen tulus. Buka lembaran kenangan ini bersama alunan melodi manis.
                </p>
              </div>

              <motion.button
                id="btn-start-journey"
                onClick={handleStart}
                className="w-full py-4 px-6 bg-brand-rose text-white font-semibold rounded-2xl shadow-xl shadow-brand-rose/20 hover:bg-mauve transition duration-300 ease-in-out cursor-pointer flex items-center justify-center gap-2"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                Buka & Mulai Perjalanan
                <Heart className="w-4 h-4 fill-white" />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Music Toggle Button (Fixed at bottom-right) */}
      {!needsInteraction && (
        <motion.button
          id="music-toggle-btn"
          onClick={togglePlay}
          className="fixed bottom-6 right-6 z-40 p-4 bg-white/80 hover:bg-white border border-brand-rose/20 rounded-full shadow-lg text-brand-rose cursor-pointer flex items-center justify-center transition-all"
          title={isPlaying ? "Mute Music" : "Play Music"}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
        >
          {isPlaying ? (
            <div className="relative">
              <Volume2 className="w-6 h-6 animate-pulse" />
              {/* Visual mini-bars indicator */}
              <span className="absolute -top-1 -right-1 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-rose opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-rose"></span>
              </span>
            </div>
          ) : (
            <VolumeX className="w-6 h-6 text-slate-400" />
          )}
        </motion.button>
      )}
    </>
  );
}

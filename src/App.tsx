import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Landing from "./pages/Landing";
import Gallery from "./pages/Gallery";
import OurSong from "./pages/OurSong";
import Letter from "./pages/Letter";
import { MusicProvider } from "./context/MusicContext";

export default function App() {
  return (
    <MusicProvider>
      <BrowserRouter>
        <div id="main-app-container" className="min-h-screen flex flex-col font-sans select-none antialiased bg-blush overflow-x-hidden">
          {/* Navigation Bar at Fixed Position */}
          <Navbar />

          {/* Scrollable Container with Smooth Inner Transitions */}
          <main className="flex-grow z-10">
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/songs" element={<OurSong />} />
              <Route path="/letter" element={<Letter />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </MusicProvider>
  );
}

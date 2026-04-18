import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Download, Music, Volume2 } from 'lucide-react';

const songs = [
  {
    title: "SoundHelix Song 1",
    artist: "SoundHelix",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop"
  },
  {
    title: "SoundHelix Song 2",
    artist: "SoundHelix",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?w=300&h=300&fit=crop"
  },
  {
    title: "SoundHelix Song 3",
    artist: "SoundHelix",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://images.unsplash.com/photo-1459749411177-042180ce673c?w=300&h=300&fit=crop"
  }
];

function App() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef(null);

  const currentTrack = songs[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current.play().catch(error => {
        console.error("Playback failed:", error);
        setIsPlaying(false);
      });
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleTimeUpdate = () => {
    const current = audioRef.current.currentTime;
    const dur = audioRef.current.duration;
    if (dur) {
      setProgress((current / dur) * 100);
      setDuration(dur);
    }
  };

  const handleLoadedMetadata = () => {
    setDuration(audioRef.current.duration);
  };

  const handleProgressChange = (e) => {
    const newProgress = parseFloat(e.target.value);
    const newTime = (newProgress / 100) * duration;
    audioRef.current.currentTime = newTime;
    setProgress(newProgress);
  };

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % songs.length);
  };

  const skipBack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + songs.length) % songs.length);
  };

  const handleTrackEnded = () => {
    skipForward();
  };

  const formatTime = (time) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col">
      {/* Header */}
      <header className="p-6 border-b border-gray-800">
        <div className="container mx-auto flex items-center gap-3">
          <Music className="text-indigo-500 w-8 h-8" />
          <h1 className="text-2xl font-bold tracking-tight">VibePlayer</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto p-6 flex flex-col md:flex-row gap-8 overflow-hidden">
        {/* Track List */}
        <div className="flex-1 overflow-y-auto pr-4">
          <h2 className="text-xl font-semibold mb-4">Your Library</h2>
          <div className="space-y-2">
            {songs.map((song, index) => (
              <div
                key={index}
                className={`p-3 rounded-lg flex items-center gap-4 transition-colors cursor-pointer ${
                  currentTrackIndex === index ? 'bg-indigo-600' : 'bg-gray-800 hover:bg-gray-700'
                }`}
                onClick={() => {
                  setCurrentTrackIndex(index);
                  setIsPlaying(true);
                }}
              >
                <img src={song.cover} alt={song.title} className="w-12 h-12 rounded object-cover" />
                <div className="flex-1">
                  <div className="font-medium">{song.title}</div>
                  <div className="text-sm opacity-70">{song.artist}</div>
                </div>
                {currentTrackIndex === index && isPlaying ? (
                  <Pause className="w-5 h-5" />
                ) : (
                  <Play className="w-5 h-5" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Current Track Details (Mobile/Desktop split) */}
        <div className="hidden md:flex flex-col items-center justify-center w-80 bg-gray-800 p-8 rounded-2xl shadow-xl">
          <img
            src={currentTrack.cover}
            alt={currentTrack.title}
            className="w-64 h-64 rounded-xl shadow-2xl mb-6 object-cover"
          />
          <h2 className="text-2xl font-bold text-center mb-1">{currentTrack.title}</h2>
          <p className="text-indigo-400 font-medium">{currentTrack.artist}</p>
        </div>
      </main>

      {/* Audio Element */}
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleTrackEnded}
      />

      {/* Player Bar */}
      <footer className="bg-gray-800 border-t border-gray-700 p-4 sticky bottom-0">
        <div className="container mx-auto flex flex-col md:flex-row items-center gap-4">
          {/* Info */}
          <div className="flex items-center gap-4 w-full md:w-1/4">
            <img src={currentTrack.cover} alt="" className="w-12 h-12 rounded md:hidden" />
            <div className="truncate">
              <div className="font-semibold truncate">{currentTrack.title}</div>
              <div className="text-sm opacity-70 truncate">{currentTrack.artist}</div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-col items-center flex-1 w-full gap-2">
            <div className="flex items-center gap-6">
              <button onClick={skipBack} className="hover:text-indigo-400 transition-colors">
                <SkipBack className="w-6 h-6" />
              </button>
              <button
                onClick={togglePlay}
                className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 transition-transform"
              >
                {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
              </button>
              <button onClick={skipForward} className="hover:text-indigo-400 transition-colors">
                <SkipForward className="w-6 h-6" />
              </button>
            </div>

            <div className="flex items-center gap-3 w-full max-w-xl">
              <span className="text-xs opacity-70 w-10 text-right">{formatTime(audioRef.current?.currentTime || 0)}</span>
              <input
                type="range"
                min="0"
                max="100"
                step="0.1"
                value={progress}
                onChange={handleProgressChange}
                className="flex-1 h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
              <span className="text-xs opacity-70 w-10">{formatTime(duration)}</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-4 w-full md:w-1/4">
            <a
              href={currentTrack.url}
              download={`${currentTrack.title}.mp3`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 hover:bg-gray-700 rounded-full transition-colors flex items-center gap-2 text-sm"
              title="Download Track"
            >
              <Download className="w-5 h-5" />
              <span className="md:hidden">Download</span>
            </a>
            <div className="hidden md:flex items-center gap-2 opacity-70">
              <Volume2 className="w-5 h-5" />
              <div className="w-20 h-1 bg-gray-600 rounded-full">
                <div className="w-2/3 h-full bg-white rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

import { useState, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Shuffle, Repeat, Heart, PictureInPicture2, ListMusic, VolumeX } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useProject } from './ProjectContext';
import { useIsMobile } from './ui/use-mobile';

export function MusicPlayer() {
  const isMobile = useIsMobile();
  const { 
    currentProject, 
    isPlaying, 
    setIsPlaying, 
    scrollProgress, 
    backgroundSong,
    isBackgroundMusicPlaying,
    setIsBackgroundMusicPlaying,
    audioRef,
    currentTime,
    volume,
    setVolume,
    autoplayBlocked
  } = useProject();
  
  const [isLiked, setIsLiked] = useState(false);
  const [isShuffled, setIsShuffled] = useState(false);
  const [repeatMode, setRepeatMode] = useState(0); // 0: off, 1: repeat all, 2: repeat one
  const [isMuted, setIsMuted] = useState(false);
  const [showAutoplayNotice, setShowAutoplayNotice] = useState(false);

  // Show autoplay notice when blocked
  useEffect(() => {
    if (autoplayBlocked) {
      setShowAutoplayNotice(true);
      
      // Hide notice on first click anywhere
      const handleFirstClick = () => {
        setShowAutoplayNotice(false);
        document.removeEventListener('click', handleFirstClick);
      };
      
      document.addEventListener('click', handleFirstClick);
      
      // Also hide after 5 seconds as fallback
      const timer = setTimeout(() => {
        setShowAutoplayNotice(false);
        document.removeEventListener('click', handleFirstClick);
      }, 5000);
      
      return () => {
        clearTimeout(timer);
        document.removeEventListener('click', handleFirstClick);
      };
    }
  }, [autoplayBlocked]);

  // Determine what to display - project or background song
  const currentItem = currentProject ? {
    title: currentProject.title,
    artist: currentProject.subtitle,
    album: `${currentProject.category === 'project' ? 'Projects' : currentProject.category === 'case-study' ? 'Case Studies' : 'Product Breakdowns'}`,
    image: currentProject.image,
    duration: currentProject.duration
  } : backgroundSong;

  const handlePlayPause = () => {
    if (currentProject) {
      // If a project is selected, toggle project "playback"
      setIsPlaying(!isPlaying);
    } else {
      // If no project is selected, control background music
      setIsPlaying(!isPlaying);
      setIsBackgroundMusicPlaying(!isBackgroundMusicPlaying);
    }
  };

  const handleVolumeChange = (newVolume: number) => {
    setVolume(newVolume / 100);
    setIsMuted(newVolume === 0);
  };

  const toggleMute = () => {
    if (isMuted) {
      setVolume(0.7);
      setIsMuted(false);
    } else {
      setVolume(0);
      setIsMuted(true);
    }
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  // Calculate progress for display
  const displayProgress = currentProject ? scrollProgress : 
    (audioRef.current && audioRef.current.duration) ? 
    (currentTime / audioRef.current.duration) * 100 : 0;

  const currentDisplayTime = currentProject ? 
    Math.floor((scrollProgress / 100) * 240) : // 4 minutes for projects
    currentTime;

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!currentProject && audioRef.current && audioRef.current.duration) {
      const rect = e.currentTarget.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const width = rect.width;
      const newTime = (clickX / width) * audioRef.current.duration;
      audioRef.current.currentTime = newTime;
    }
  };

  return (
    <>
      {/* Autoplay Notice */}
      {showAutoplayNotice && (
        <div className="fixed top-4 right-4 bg-yellow-600 text-white px-4 py-2 rounded-lg shadow-lg z-50 animate-pulse">
          Click anywhere to start the music! 🎵
        </div>
      )}

      <div className="bg-gray-900 border-t border-gray-800 px-2 md:px-4 py-2 md:py-3 flex items-center justify-between">
        {/* Currently Playing */}
        <div className={`flex items-center ${isMobile ? 'space-x-2' : 'space-x-4'} min-w-0 ${isMobile ? 'flex-1' : 'flex-1'}`}>
          <ImageWithFallback
            src={currentItem.image}
            alt={currentItem.title}
            className={`${isMobile ? 'w-10 h-10' : 'w-14 h-14'} rounded object-cover flex-shrink-0`}
          />
          <div className="min-w-0 hidden sm:block">
            <h4 className="text-white font-medium truncate hover:underline cursor-pointer text-sm md:text-base">
              {currentItem.title}
            </h4>
            <p className="text-gray-400 text-xs md:text-sm truncate hover:underline cursor-pointer">
              {currentItem.artist}
            </p>
          </div>
          {!isMobile && (
            <>
              <button
                onClick={() => setIsLiked(!isLiked)}
                className={`transition-colors ${isLiked ? 'text-green-500' : 'text-gray-400 hover:text-white'}`}
              >
                <Heart size={16} fill={isLiked ? 'currentColor' : 'none'} />
              </button>
              <button className="text-gray-400 hover:text-white transition-colors">
                <PictureInPicture2 size={16} />
              </button>
            </>
          )}
        </div>

        {/* Player Controls */}
        <div className={`flex flex-col items-center ${isMobile ? 'space-y-1' : 'space-y-2'} ${isMobile ? 'flex-1' : 'flex-1 max-w-lg'}`}>
          <div className={`flex items-center ${isMobile ? 'space-x-2' : 'space-x-4'}`}>
            {!isMobile && (
              <button
                onClick={() => setIsShuffled(!isShuffled)}
                className={`transition-colors ${isShuffled ? 'text-green-500' : 'text-gray-400 hover:text-white'}`}
              >
                <Shuffle size={18} />
              </button>
            )}
            <button className="text-gray-400 hover:text-white transition-colors">
              <SkipBack size={isMobile ? 16 : 18} />
            </button>
            <button
              onClick={handlePlayPause}
              className="bg-white text-black hover:bg-gray-200 transition-colors p-2 rounded-full"
            >
              {isPlaying ? <Pause size={isMobile ? 16 : 18} fill="currentColor" /> : <Play size={isMobile ? 16 : 18} fill="currentColor" />}
            </button>
            <button className="text-gray-400 hover:text-white transition-colors">
              <SkipForward size={isMobile ? 16 : 18} />
            </button>
            {!isMobile && (
              <button
                onClick={() => setRepeatMode((prev) => (prev + 1) % 3)}
                className={`transition-colors ${repeatMode > 0 ? 'text-green-500' : 'text-gray-400 hover:text-white'}`}
              >
                <Repeat size={18} />
                {repeatMode === 2 && <span className="text-xs absolute -mt-2 -mr-2">1</span>}
              </button>
            )}
          </div>

          {/* Progress Bar */}
          <div className={`flex items-center ${isMobile ? 'space-x-2' : 'space-x-3'} w-full`}>
            {!isMobile && (
              <span className="text-gray-400 text-xs tabular-nums">
                {formatTime(currentDisplayTime)}
              </span>
            )}
            <div 
              className="flex-1 h-1 bg-gray-600 rounded-full group cursor-pointer"
              onClick={handleProgressClick}
            >
              <div
                className="h-full bg-white rounded-full transition-all duration-100 group-hover:bg-green-500 relative"
                style={{ width: `${displayProgress}%` }}
              >
                <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
            {!isMobile && (
              <span className="text-gray-400 text-xs tabular-nums">
                {currentItem.duration}
              </span>
            )}
          </div>
        </div>

        {/* Volume and Additional Controls */}
        {!isMobile && (
          <div className="flex items-center space-x-4 min-w-0 flex-1 justify-end">
            <button className="text-gray-400 hover:text-white transition-colors">
              <ListMusic size={18} />
            </button>
            <div className="flex items-center space-x-2">
              <button onClick={toggleMute} className="text-gray-400 hover:text-white transition-colors">
                {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
              </button>
              <div className="w-24 h-1 bg-gray-600 rounded-full cursor-pointer group relative">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={volume * 100}
                  onChange={(e) => handleVolumeChange(parseInt(e.target.value))}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <div
                  className="h-full bg-white rounded-full transition-all duration-100 group-hover:bg-green-500 relative"
                  style={{ width: `${volume * 100}%` }}
                >
                  <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            </div>
            <button className="text-gray-400 hover:text-white transition-colors">
              <PictureInPicture2 size={18} />
            </button>
          </div>
        )}
      </div>
    </>
  );
}
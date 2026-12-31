
import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import "./MusicPlayer.css";

const MusicPlayer = forwardRef((props, ref) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const playMusic = useCallback(async () => {
    const audio = audioRef.current;

    if (!audio) return;

    try {
      await audio.play();
    } catch (error) {
      if (error.name !== "NotAllowedError") {
        console.error("Error playing audio:", error);
      }
    }
  }, []);

  const pauseMusic = useCallback(() => {
    const audio = audioRef.current;

    if (audio) {
      audio.pause();
    }
  }, []);

  const toggleMusic = useCallback(() => {
    const audio = audioRef.current;

    if (!audio) return;

    if (audio.paused) {
      playMusic();
    } else {
      pauseMusic();
    }
  }, [playMusic, pauseMusic]);

  // Expose controls to parent component
  useImperativeHandle(
    ref,
    () => ({
      play: playMusic,
      pause: pauseMusic,
      toggle: toggleMusic,
    }),
    [playMusic, pauseMusic, toggleMusic]
  );

  // Sync React state with actual audio events
  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleEnded = () => setIsPlaying(false);

    audio.volume = 0.5;

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("ended", handleEnded);

    // Attempt autoplay
    playMusic();

    return () => {
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("ended", handleEnded);

      audio.pause();
    };
  }, [playMusic]);

  return (
    <>
      <audio ref={audioRef} loop preload="auto">
        <source src="/Kaise_Ab_Kahein.mp3" type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>

      <button
        className="music-toggle"
        onClick={toggleMusic}
        aria-label={isPlaying ? "Pause music" : "Play music"}
        aria-pressed={isPlaying}
        type="button"
      >
        {isPlaying ? "⏸ Pause Music" : "🎵 Play Music"}
      </button>
    </>
  );
});

MusicPlayer.displayName = "MusicPlayer";

export default MusicPlayer;

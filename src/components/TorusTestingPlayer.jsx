import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

function formatTestingVideoTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return '00:00';
  }
  const totalSeconds = Math.floor(seconds);
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function TorusTestingPlayer() {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    video.muted = true;
    if (!video.paused) {
      setIsPlaying(true);
    }

    const playPromise = video.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    }

    return undefined;
  }, []);

  const handlePlayOrResume = () => {
    const video = videoRef.current;
    if (!video) return;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  };

  const handlePause = () => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
  };

  const handleSeek = (event) => {
    const video = videoRef.current;
    if (!video) return;
    const nextTime = Number(event.target.value);
    video.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const playLabel = !isPlaying && currentTime > 0 ? 'Resume' : 'Play';

  return (
    <div className="w-full rounded-2xl overflow-hidden border border-[#E2DAF5] shadow-[0_18px_46px_rgba(24,14,62,0.12)] bg-white">
      {/* Unobstructed 16:9 TORUS Testing MP4 Video */}
      <div className="w-full aspect-video bg-transparent">
        <video
          ref={videoRef}
          src="/assets/torus-testing.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          controls={false}
          disablePictureInPicture
          aria-label="TORUS Testing at IIT Indore and AIIMS Bhopal"
          onPlay={() => setIsPlaying(true)}
          onPlaying={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
          onLoadedData={(e) => setDuration(e.currentTarget.duration || 0)}
          onDurationChange={(e) => setDuration(e.currentTarget.duration || 0)}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
          className="w-full h-full object-contain block"
        />
      </div>

      {/* Independent Playback Controls Area Below the Second Video */}
      <div className="bg-[#F8F5FF] border-t border-[#E4DCF7] px-4 py-3 sm:px-5 sm:py-3.5 flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-4">
        {/* Play / Resume & Pause Buttons */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            type="button"
            onClick={handlePlayOrResume}
            disabled={isPlaying}
            aria-label={playLabel}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg font-montserrat text-[13px] font-semibold transition-colors duration-150 ${
              isPlaying
                ? 'bg-[#503098] text-white cursor-default'
                : 'bg-[#6D28D9] hover:bg-[#503098] text-white cursor-pointer shadow-sm'
            }`}
          >
            <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
            <span>{playLabel}</span>
          </button>

          <button
            type="button"
            onClick={handlePause}
            disabled={!isPlaying}
            aria-label="Pause"
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg font-montserrat text-[13px] font-semibold border transition-colors duration-150 ${
              !isPlaying
                ? 'bg-[#EDE6FF] border-[#D7CBF4] text-[#503098] cursor-default'
                : 'bg-white hover:bg-[#F2ECFF] border-[#D4C7F4] text-[#28155B] cursor-pointer'
            }`}
          >
            <Pause className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
            <span>Pause</span>
          </button>
        </div>

        {/* Interactive Progress Bar */}
        <div className="relative flex-1 flex items-center h-6">
          <div className="w-full h-2 rounded-full bg-[#E1D8F7] overflow-hidden pointer-events-none">
            <div
              className="h-full rounded-full bg-[#6D28D9] transition-[width] duration-100 ease-linear"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <input
            type="range"
            min={0}
            max={duration || 0}
            step={0.1}
            value={Math.min(currentTime, duration || 0)}
            onChange={handleSeek}
            aria-label="Seek second video progress"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <div
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-white border-2 border-[#6D28D9] shadow-sm pointer-events-none"
            style={{ left: `${progressPercent}%` }}
            aria-hidden="true"
          />
        </div>

        {/* Current Playback Time & Total Duration */}
        <div className="font-montserrat text-[13px] font-semibold text-[#2E1B63] tabular-nums flex-shrink-0 text-right">
          <span>{formatTestingVideoTime(currentTime)}</span>
          <span className="mx-1 text-[#8D80B0]">/</span>
          <span className="text-[#5C4E85]">{formatTestingVideoTime(duration)}</span>
        </div>
      </div>
    </div>
  );
}

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize,
  Minimize,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';

const TORUS_VIDEOS = [
  {
    id: 'torus-demo',
    title: 'TORUS Tele-Operated Robotic Ultrasound Demonstration',
    description:
      'TORUS connects the Doctor Station and Patient Station for real-time remote robotic ultrasound examinations.',
    src: '/assets/torus-demo.mp4',
    thumbnail: '/assets/videos/torus-demo-thumb.jpg',
  },
  {
    id: 'torus-testing',
    title: 'TORUS Clinical Testing – IIT Indore & AIIMS Bhopal',
    description:
      'Live clinical testing between AIIMS Bhopal and IIT Indore demonstrating remote probe control and live ultrasound imaging.',
    src: '/assets/torus-testing.mp4',
    thumbnail: '/assets/videos/torus-testing-thumb.jpg',
  },
  {
    id: 'miniature-torus',
    title: 'Miniature TORUS System Demonstration',
    description:
      'Miniature TORUS system demonstration showcasing robotic ultrasound arm movement and positioning.',
    src: '/assets/miniature-torus-demonstration.mp4',
    thumbnail: '/assets/videos/miniature-torus-thumb.jpg',
  },
];

function formatPlaybackTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return '0:00';
  }
  const totalSeconds = Math.floor(seconds);
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

export default function TorusVideoGallery() {
  const trackRef = useRef(null);
  const modalPlayerRef = useRef(null);
  const modalVideoRef = useRef(null);

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  const [activeVideo, setActiveVideo] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const updateScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    setCanScrollPrev(track.scrollLeft > 4);
    setCanScrollNext(track.scrollLeft < maxScroll - 4);
    setScrollProgress(maxScroll > 0 ? track.scrollLeft / maxScroll : 0);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, [updateScrollState]);

  const scrollCarousel = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const step = Math.max(280, track.clientWidth * 0.65);
    track.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  const openVideoModal = (video) => {
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setIsMuted(false);
    setActiveVideo(video);
  };

  const closeVideoModal = useCallback(() => {
    const videoEl = modalVideoRef.current;
    if (videoEl) {
      videoEl.pause();
    }
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    setIsPlaying(false);
    setActiveVideo(null);
  }, []);

  useEffect(() => {
    if (!activeVideo) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeVideoModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeVideo, closeVideoModal]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  useEffect(() => {
    if (!activeVideo) return;
    const videoEl = modalVideoRef.current;
    if (!videoEl) return;

    videoEl.volume = volume;
    videoEl.muted = isMuted;

    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          // Fallback to muted playback if browser blocks unmuted autoplay
          videoEl.muted = true;
          setIsMuted(true);
          videoEl
            .play()
            .then(() => setIsPlaying(true))
            .catch(() => setIsPlaying(false));
        });
    }
  }, [activeVideo]);

  const handlePlayOrResume = () => {
    const videoEl = modalVideoRef.current;
    if (!videoEl) return;
    videoEl
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => {});
  };

  const handlePause = () => {
    const videoEl = modalVideoRef.current;
    if (!videoEl) return;
    videoEl.pause();
    setIsPlaying(false);
  };

  const handleSeek = (event) => {
    const videoEl = modalVideoRef.current;
    if (!videoEl) return;
    const nextTime = Number(event.target.value);
    videoEl.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const handleToggleMute = () => {
    const videoEl = modalVideoRef.current;
    if (!videoEl) return;
    const nextMuted = !isMuted;
    videoEl.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && volume === 0) {
      videoEl.volume = 0.7;
      setVolume(0.7);
    }
  };

  const handleVolumeChange = (event) => {
    const videoEl = modalVideoRef.current;
    if (!videoEl) return;
    const nextVolume = Number(event.target.value);
    videoEl.volume = nextVolume;
    videoEl.muted = nextVolume === 0;
    setVolume(nextVolume);
    setIsMuted(nextVolume === 0);
  };

  const handleToggleFullscreen = () => {
    const container = modalPlayerRef.current;
    if (!container) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (container.requestFullscreen) {
      container.requestFullscreen().catch(() => {});
    }
  };

  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const playActionLabel =
    !isPlaying && currentTime > 0 && (!duration || currentTime < duration - 0.25)
      ? 'Resume'
      : 'Play';

  return (
    <>
      {/* Top Carousel Arrow Controls */}
      <div className="flex items-center justify-end gap-2.5 mb-5 sm:mb-6">
        <button
          type="button"
          onClick={() => scrollCarousel('prev')}
          disabled={!canScrollPrev}
          aria-label="Previous video"
          className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-200 ${
            canScrollPrev
              ? 'border-[#1E1438] text-[#1E1438] hover:bg-[#F4EEFF] hover:border-[#6D28D9] hover:text-[#6D28D9] cursor-pointer'
              : 'border-[#DCD7EA] text-[#BEB7D1] cursor-not-allowed'
          }`}
        >
          <ChevronLeft className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => scrollCarousel('next')}
          disabled={!canScrollNext}
          aria-label="Next video"
          className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-200 ${
            canScrollNext
              ? 'border-[#1E1438] text-[#1E1438] hover:bg-[#F4EEFF] hover:border-[#6D28D9] hover:text-[#6D28D9] cursor-pointer'
              : 'border-[#DCD7EA] text-[#BEB7D1] cursor-not-allowed'
          }`}
        >
          <ChevronRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
        </button>
      </div>

      {/* Horizontal Video Cards Carousel */}
      <div
        ref={trackRef}
        onScroll={updateScrollState}
        className="no-scrollbar flex gap-5 lg:gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2"
      >
        {TORUS_VIDEOS.map((video) => (
          <article
            key={video.id}
            className="snap-start flex-shrink-0 w-[88%] sm:w-[70%] md:w-[calc((100%-20px)/2.15)] lg:w-[calc((100%-24px)/2.24)] flex flex-col"
          >
            <button
              type="button"
              onClick={() => openVideoModal(video)}
              aria-label={`Watch video: ${video.title}`}
              className="group relative w-full aspect-video rounded-xl overflow-hidden bg-[#140A2E] shadow-[0_10px_28px_rgba(20,10,50,0.1)] cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]"
            >
              <img
                src={video.thumbnail}
                alt={video.title}
                className="w-full h-full object-cover block transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />

              <span
                className="absolute inset-0 bg-black/15 group-hover:bg-black/25 transition-colors duration-300"
                aria-hidden="true"
              />

              <span className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="inline-flex items-center gap-2 rounded-full bg-white text-[#110A2E] px-5 py-2.5 font-montserrat text-[13.5px] sm:text-[14px] font-semibold shadow-[0_8px_24px_rgba(10,4,28,0.28)] transition-all duration-200 group-hover:scale-105 group-hover:shadow-[0_12px_28px_rgba(109,40,217,0.32)]">
                  <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  <span>Watch Video</span>
                </span>
              </span>
            </button>

            <p className="mt-3 text-[13.5px] sm:text-[14.5px] leading-[1.55] text-[#2F2A42]">
              {video.description}
            </p>
          </article>
        ))}
      </div>

      {/* Subtle Carousel Scroll Indicator */}
      <div className="mt-4 w-full h-[3px] rounded-full bg-[#ECE8F6] overflow-hidden">
        <div
          className="h-full rounded-full bg-[#6D28D9] transition-transform duration-150 ease-out origin-left"
          style={{
            width: '42%',
            transform: `translateX(${scrollProgress * 138}%)`,
          }}
        />
      </div>

      {/* Video Popup Modal */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          onClick={closeVideoModal}
          className="torus-modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/65 backdrop-blur-[2px]"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="torus-modal-panel relative w-full max-w-[960px] bg-white rounded-2xl p-3 sm:p-5 shadow-[0_28px_72px_rgba(8,2,26,0.45)]"
          >
            <div
              ref={modalPlayerRef}
              className="relative w-full aspect-video rounded-xl overflow-hidden bg-black"
            >
              {/* Close (X) Button */}
              <button
                type="button"
                onClick={closeVideoModal}
                aria-label="Close video popup"
                className="absolute top-3 right-3 z-30 w-9 h-9 rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
              </button>

              <video
                ref={modalVideoRef}
                key={activeVideo.id}
                src={activeVideo.src}
                playsInline
                preload="auto"
                controls={false}
                onClick={() => (isPlaying ? handlePause() : handlePlayOrResume())}
                onPlay={() => setIsPlaying(true)}
                onPlaying={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
                onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
                onDurationChange={(e) => setDuration(e.currentTarget.duration || 0)}
                onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
                className="w-full h-full object-contain block cursor-pointer"
              />

              {/* Bottom Video Controls inside Modal */}
              <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/85 via-black/50 to-transparent px-4 pt-8 pb-3 text-white">
                {/* Control Row */}
                <div className="flex items-center justify-between gap-3 mb-2.5">
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={isPlaying ? handlePause : handlePlayOrResume}
                      aria-label={isPlaying ? 'Pause' : playActionLabel}
                      className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[13px] font-montserrat font-semibold text-white hover:bg-white/15 transition-colors cursor-pointer"
                    >
                      {isPlaying ? (
                        <Pause className="w-4 h-4 fill-current" aria-hidden="true" />
                      ) : (
                        <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                      )}
                      <span>{isPlaying ? 'Pause' : playActionLabel}</span>
                    </button>

                    <span className="font-montserrat text-[13px] font-medium text-white/90 tabular-nums">
                      {formatPlaybackTime(currentTime)} / {formatPlaybackTime(duration)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={handleToggleMute}
                        aria-label={isMuted ? 'Unmute' : 'Mute'}
                        className="p-1.5 rounded-md text-white hover:bg-white/15 transition-colors cursor-pointer"
                      >
                        {isMuted || volume === 0 ? (
                          <VolumeX className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <Volume2 className="w-4 h-4" aria-hidden="true" />
                        )}
                      </button>
                      <input
                        type="range"
                        min={0}
                        max={1}
                        step={0.05}
                        value={isMuted ? 0 : volume}
                        onChange={handleVolumeChange}
                        aria-label="Volume"
                        className="hidden sm:block w-16 accent-[#A78BFA] cursor-pointer"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={handleToggleFullscreen}
                      aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
                      className="p-1.5 rounded-md text-white hover:bg-white/15 transition-colors cursor-pointer"
                    >
                      {isFullscreen ? (
                        <Minimize className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Maximize className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Interactive Progress Seek Bar */}
                <div className="relative flex items-center h-4">
                  <div className="w-full h-1 rounded-full bg-white/30 overflow-hidden pointer-events-none">
                    <div
                      className="h-full rounded-full bg-white transition-[width] duration-100 ease-linear"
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
                    aria-label="Seek video progress"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <div
                    className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-white shadow-md pointer-events-none"
                    style={{ left: `${progressPercent}%` }}
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

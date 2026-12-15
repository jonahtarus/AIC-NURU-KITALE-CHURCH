import React, { useEffect, useRef, useState, useCallback } from 'react';

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

interface YouTubeLivePlayerProps {
  videoId: string;
  title?: string;
  isLive?: boolean;
  autoPlay?: boolean;
  initialMuted?: boolean;
  className?: string;
  onOpenTheater?: () => void;
}

export const YouTubeLivePlayer: React.FC<YouTubeLivePlayerProps> = ({
  videoId,
  title = 'AIC Nuru Kitale Broadcast',
  isLive = true,
  autoPlay = true,
  initialMuted = true,
  className = 'w-full h-full',
  onOpenTheater
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<any>(null);
  const isMutedRef = useRef<boolean>(initialMuted);
  const hasSyncedOnStartRef = useRef<boolean>(false);

  const [isApiReady, setIsApiReady] = useState<boolean>(
    () => typeof window !== 'undefined' && Boolean(window.YT && window.YT.Player)
  );
  const [isMuted, setIsMuted] = useState<boolean>(initialMuted);

  // Load YouTube IFrame API script once globally
  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (window.YT && window.YT.Player) {
      setIsApiReady(true);
      return;
    }

    const existingScript = document.getElementById('yt-iframe-api-script');
    if (!existingScript) {
      const tag = document.createElement('script');
      tag.id = 'yt-iframe-api-script';
      tag.src = 'https://www.youtube.com/iframe_api';
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag?.parentNode?.insertBefore(tag, firstScriptTag);
    }

    const previousOnReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (previousOnReady) previousOnReady();
      setIsApiReady(true);
    };
  }, []);

  // Seek directly to the rightmost live edge without lagging or reloading
  const snapToLiveEdge = useCallback((player: any, force = false): boolean => {
    if (!player || typeof player.seekTo !== 'function') return false;
    try {
      const duration = typeof player.getDuration === 'function' ? Number(player.getDuration()) || 0 : 0;
      const current = typeof player.getCurrentTime === 'function' ? Number(player.getCurrentTime()) || 0 : 0;

      // Once duration is known (> 15s), seek right to the live edge if behind by > 8 seconds
      if (duration > 15) {
        if (force || duration - current > 8) {
          player.seekTo(duration, true);
          return false; // confirm on next tick that playhead reached live edge
        }
        return true; // already within 8s of real-time live edge
      }

      if (force) {
        player.seekTo(9999999, true);
      }
      return false;
    } catch {
      return false;
    }
  }, []);

  // Initialize YT.Player inside an isolated DOM child so React never conflicts with YouTube's iframe replacement
  useEffect(() => {
    if (!isApiReady || !containerRef.current || !videoId) return;

    let isSubscribed = true;
    hasSyncedOnStartRef.current = false;
    let startupSyncInterval: ReturnType<typeof setInterval> | null = null;
    let startupTimeout: ReturnType<typeof setTimeout> | null = null;

    const mountNode = document.createElement('div');
    mountNode.style.width = '100%';
    mountNode.style.height = '100%';
    containerRef.current.innerHTML = '';
    containerRef.current.appendChild(mountNode);

    const stopStartupSync = () => {
      if (startupSyncInterval) {
        clearInterval(startupSyncInterval);
        startupSyncInterval = null;
      }
      if (startupTimeout) {
        clearTimeout(startupTimeout);
        startupTimeout = null;
      }
    };

    try {
      const player = new window.YT.Player(mountNode, {
        width: '100%',
        height: '100%',
        videoId,
        playerVars: {
          autoplay: autoPlay ? 1 : 0,
          mute: isMutedRef.current ? 1 : 0,
          playsinline: 1,
          rel: 0,
          modestbranding: 1,
          enablejsapi: 1,
          origin: typeof window !== 'undefined' ? window.location.origin : undefined
        },
        events: {
          onReady: (event: any) => {
            if (!isSubscribed) return;
            const target = event.target;
            playerRef.current = target;

            if (autoPlay) {
              try {
                if (isMutedRef.current && typeof target.mute === 'function') {
                  target.mute();
                } else if (!isMutedRef.current && typeof target.unMute === 'function') {
                  target.unMute();
                  if (typeof target.setVolume === 'function') target.setVolume(100);
                }
                if (typeof target.playVideo === 'function') {
                  target.playVideo();
                }
              } catch {}
            }

            if (isLive) {
              // Run a short startup watcher so the moment YouTube loads the live DVR duration,
              // we jump immediately from 0:00 (e.g. -52:00) straight to the exact live edge.
              let ticks = 0;
              startupSyncInterval = setInterval(() => {
                if (!isSubscribed || hasSyncedOnStartRef.current) {
                  stopStartupSync();
                  return;
                }
                ticks++;
                const state = typeof target.getPlayerState === 'function' ? target.getPlayerState() : -1;
                if (state === 1 || state === 3) {
                  const synced = snapToLiveEdge(target, false);
                  if (synced) {
                    hasSyncedOnStartRef.current = true;
                    stopStartupSync();
                  }
                }
                if (ticks >= 25) {
                  hasSyncedOnStartRef.current = true;
                  stopStartupSync();
                }
              }, 450);

              startupTimeout = setTimeout(() => {
                hasSyncedOnStartRef.current = true;
                stopStartupSync();
              }, 12_000);
            }
          },
          onStateChange: (event: any) => {
            if (!isSubscribed) return;
            // 1 = YT.PlayerState.PLAYING
            if (event.data === 1 && isLive && !hasSyncedOnStartRef.current) {
              const synced = snapToLiveEdge(event.target, false);
              if (synced) {
                hasSyncedOnStartRef.current = true;
                stopStartupSync();
              }
            }
          },
          onError: (event: any) => {
            if (!isSubscribed) return;
            stopStartupSync();
            console.warn('YouTube player notice:', event?.data);
          }
        }
      });

      playerRef.current = player;
    } catch (err) {
      console.warn('YT Player init error:', err);
    }

    return () => {
      isSubscribed = false;
      stopStartupSync();
      if (playerRef.current && typeof playerRef.current.destroy === 'function') {
        try {
          playerRef.current.destroy();
        } catch {}
        playerRef.current = null;
      }
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, [videoId, isApiReady, isLive, autoPlay, snapToLiveEdge]);

  // Toggle Mute seamlessly via YT API without reloading the video
  const toggleMute = () => {
    const nextMuted = !isMuted;
    isMutedRef.current = nextMuted;
    setIsMuted(nextMuted);

    const player = playerRef.current;
    if (player) {
      try {
        if (nextMuted) {
          if (typeof player.mute === 'function') player.mute();
        } else {
          if (typeof player.unMute === 'function') player.unMute();
          if (typeof player.setVolume === 'function') player.setVolume(100);
          if (typeof player.playVideo === 'function') player.playVideo();
        }
      } catch (err) {
        console.warn('Volume toggle notice:', err);
      }
    }
  };

  return (
    <div className={`relative bg-black overflow-hidden select-none ${className}`} aria-label={title}>
      {/* Isolated YT Player Container */}
      <div ref={containerRef} className="w-full h-full aspect-video" />

      {/* Minimal Live Status & Audio Controls */}
      {isLive && (
        <div className="absolute top-3 left-3 right-3 z-20 flex items-center justify-between pointer-events-none gap-2">
          <div
            onClick={() => snapToLiveEdge(playerRef.current, true)}
            className="pointer-events-auto px-3 py-1.5 rounded-full bg-[#00162c]/90 text-white text-xs font-bold shadow-lg backdrop-blur-md border border-white/20 flex items-center gap-1.5 cursor-pointer"
            title="Live Sanctuary Broadcast"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
            </span>
            <span>LIVE</span>
          </div>

          <div className="flex items-center gap-2 pointer-events-auto">
            <button
              type="button"
              onClick={toggleMute}
              className={`px-3 py-1.5 rounded-full text-xs font-bold shadow-lg backdrop-blur-md border transition-all flex items-center gap-1.5 cursor-pointer active:scale-95 ${
                isMuted
                  ? 'bg-amber-500 text-[#00162c] border-amber-300 font-extrabold animate-pulse'
                  : 'bg-[#00162c]/90 text-white border-white/20 hover:bg-[#00162c]'
              }`}
              title={isMuted ? 'Click to Unmute Sound' : 'Mute Sound'}
            >
              <span className="material-symbols-outlined text-sm">
                {isMuted ? 'volume_off' : 'volume_up'}
              </span>
              <span>{isMuted ? 'Tap to Unmute Audio' : 'Audio On'}</span>
            </button>

            {onOpenTheater && (
              <button
                type="button"
                onClick={onOpenTheater}
                className="hidden sm:flex px-2.5 py-1.5 rounded-full bg-[#00162c]/90 hover:bg-white hover:text-[#00162c] text-white text-xs font-bold shadow-lg backdrop-blur-md border border-white/20 transition-all items-center gap-1 cursor-pointer"
                title="Open Theater / Fullscreen Modal"
              >
                <span className="material-symbols-outlined text-sm">fullscreen</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

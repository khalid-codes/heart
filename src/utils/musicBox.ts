// Romantic background music controller supporting:
// 1. Optional local MP3 override (if customAudioUrl is set)
// 2. Embeddable YouTube IFrame Player (Tum Se Hi Lo-Fi / Slowed + Reverb) with
//    200x200 offscreen host, playsinline for iOS/Android, origin header, and multi-ID failover

export interface MusicController {
  start: () => Promise<void>;
  stop: () => void;
  isPlaying: () => boolean;
}

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  loadVideoById: (videoId: string) => void;
  setVolume: (vol: number) => void;
  unMute: () => void;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    elementId: string,
    options: {
      height: string;
      width: string;
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayer }) => void;
        onError?: () => void;
      };
    },
  ) => YTPlayer;
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<YTNamespace> | null = null;

function loadYouTubeApi(): Promise<YTNamespace> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('No window'));
  }
  if (window.YT && window.YT.Player) {
    return Promise.resolve(window.YT);
  }
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise((resolve, reject) => {
    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prevReady?.();
      if (window.YT) {
        resolve(window.YT);
      } else {
        reject(new Error('YouTube API unavailable'));
      }
    };

    const existing = document.querySelector(
      'script[src="https://www.youtube.com/iframe_api"]',
    );
    if (!existing) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => reject(new Error('Failed to load YouTube API'));
      document.head.appendChild(script);
    }
  });

  return ytApiPromise;
}

export function createMusicBox(options: {
  youtubeVideoIds?: readonly string[];
  customAudioUrl?: string;
}): MusicController {
  const { youtubeVideoIds = [], customAudioUrl } = options;

  let playing = false;
  let audioEl: HTMLAudioElement | null = null;
  let ytPlayer: YTPlayer | null = null;
  let ytReady = false;
  let ytPendingPlay = false;
  let videoIdx = 0;
  let fadeTimer: number | null = null;

  const clearFade = () => {
    if (fadeTimer !== null) {
      window.clearInterval(fadeTimer);
      fadeTimer = null;
    }
  };

  const ensureYouTubeHost = () => {
    const wrapperId = 'hafsa-yt-wrapper';
    const playerId = 'hafsa-yt-player';
    let wrapper = document.getElementById(wrapperId);
    if (wrapper) {
      wrapper.remove();
    }
    wrapper = document.createElement('div');
    wrapper.id = wrapperId;
    // YouTube requires >= 200x200 player dimensions to allow playback reliably
    wrapper.style.position = 'fixed';
    wrapper.style.left = '-9999px';
    wrapper.style.top = '-9999px';
    wrapper.style.width = '240px';
    wrapper.style.height = '240px';
    wrapper.style.pointerEvents = 'none';
    wrapper.setAttribute('aria-hidden', 'true');

    const inner = document.createElement('div');
    inner.id = playerId;
    wrapper.appendChild(inner);
    document.body.appendChild(wrapper);
    return playerId;
  };

  const playYouTubeWithFade = (player: YTPlayer) => {
    try {
      player.unMute();
      player.setVolume(20);
      player.playVideo();

      clearFade();
      let vol = 20;
      fadeTimer = window.setInterval(() => {
        if (!playing) {
          clearFade();
          return;
        }
        vol = Math.min(70, vol + 5);
        player.setVolume(vol);
        if (vol >= 70) {
          clearFade();
        }
      }, 120);
    } catch {
      // ignore
    }
  };

  // Pre-warm the YouTube IFrame player silently on mount so the very first tap plays immediately
  if (youtubeVideoIds.length > 0 && !customAudioUrl && typeof window !== 'undefined') {
    const initialId = youtubeVideoIds[0];
    loadYouTubeApi()
      .then((YT) => {
        const hostId = ensureYouTubeHost();
        ytPlayer = new YT.Player(hostId, {
          height: '240',
          width: '240',
          videoId: initialId,
          playerVars: {
            autoplay: 0,
            controls: 0,
            disablekb: 1,
            fs: 0,
            loop: 1,
            playlist: initialId,
            modestbranding: 1,
            playsinline: 1,
            rel: 0,
            origin: window.location.origin,
          },
          events: {
            onReady: ({ target }) => {
              ytPlayer = target;
              ytReady = true;
              if (ytPendingPlay && playing) {
                ytPendingPlay = false;
                playYouTubeWithFade(target);
              }
            },
            onError: () => {
              // Automatically fail over to the next Lo-fi video ID if one is blocked
              if (videoIdx + 1 < youtubeVideoIds.length && ytPlayer) {
                videoIdx += 1;
                const nextId = youtubeVideoIds[videoIdx];
                ytPlayer.loadVideoById(nextId);
                if (playing) {
                  playYouTubeWithFade(ytPlayer);
                }
              }
            },
          },
        });
      })
      .catch(() => {
        // ignore network errors
      });
  }

  return {
    async start() {
      if (playing) return;
      playing = true;

      if (customAudioUrl) {
        if (!audioEl) {
          audioEl = new Audio(customAudioUrl);
          audioEl.loop = true;
        }
        audioEl.volume = 0.02;
        await audioEl.play();
        clearFade();
        fadeTimer = window.setInterval(() => {
          if (!audioEl || !playing) {
            clearFade();
            return;
          }
          audioEl.volume = Math.min(0.22, audioEl.volume + 0.015);
          if (audioEl.volume >= 0.22) clearFade();
        }, 120);
        return;
      }

      if (youtubeVideoIds.length > 0) {
        if (ytPlayer && ytReady) {
          playYouTubeWithFade(ytPlayer);
        } else {
          ytPendingPlay = true;
        }
      }
    },

    stop() {
      playing = false;
      ytPendingPlay = false;
      clearFade();
      if (audioEl) {
        audioEl.pause();
      }
      if (ytPlayer && ytReady) {
        try {
          ytPlayer.pauseVideo();
        } catch {
          // ignore
        }
      }
    },

    isPlaying() {
      return playing;
    },
  };
}

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  FaPaperPlane,
  FaPhoneAlt,
  FaVolumeMute,
  FaVolumeUp,
  FaWhatsapp,
} from 'react-icons/fa';
import motivationLoopAudio from '../assets/audio/prime-motivation-loop.mp3';
import { BUSINESS_INFO } from '../data/content';
import Button from './Button';

// Subtle, studio-grade ambient background volume (~13% linear gain so music stays
// warm and uplifting without overpowering reading or form interaction).
const TARGET_VOLUME = 0.13;
const FADE_IN_MS = 900;
const FADE_OUT_MS = 260;

// Preload the audio file at module evaluation so it begins buffering before React mounts.
if (typeof document !== 'undefined') {
  const existingPreload = document.querySelector('link[data-prime-audio-preload="true"]');
  if (!existingPreload) {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'audio';
    link.href = motivationLoopAudio;
    link.setAttribute('fetchpriority', 'high');
    link.setAttribute('data-prime-audio-preload', 'true');
    document.head.appendChild(link);
  }
}

// Track Web Audio graph per <audio> element so createMediaElementSource is never called twice.
const audioGraphMap = new WeakMap();

function attachGainNode(audio, graph) {
  if (!graph || graph.ctx.state !== 'running' || graph.source) return;
  try {
    const source = graph.ctx.createMediaElementSource(audio);
    const gainNode = graph.ctx.createGain();
    gainNode.gain.setValueAtTime(audio.volume ?? 0, graph.ctx.currentTime);
    source.connect(gainNode);
    gainNode.connect(graph.ctx.destination);
    audio.volume = 1;
    graph.source = source;
    graph.gainNode = gainNode;
  } catch (_) {
    // Fallback to native HTMLAudioElement.volume if Web Audio routing is unavailable
  }
}

function getOrUnlockAudioGraph(audio) {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;

  let graph = audioGraphMap.get(audio);
  if (!graph) {
    const ctx = new AudioCtx();
    graph = { ctx, source: null, gainNode: null };
    audioGraphMap.set(audio, graph);
  }

  if (graph.ctx.state === 'suspended') {
    graph.ctx
      .resume()
      .then(() => attachGainNode(audio, graph))
      .catch(() => {});
  } else {
    attachGainNode(audio, graph);
  }

  return graph.gainNode ? graph : null;
}

/**
 * Sticky "Enquire Now" + WhatsApp + Motivational Loop Music Experience:
 * - Mounted directly at root viewport level so it stays fixed while scrolling across Animation, Gaming & VFX pages.
 * - Preloads audio immediately, attempts instant playback with a smooth 900ms fade-in to a subtle 13% ambient level,
 *   and seamlessly unlocks via Web Audio GainNode + capture-phase gesture listeners when browsers block initial autoplay.
 *
 * Audio track: "Inspiring Teaser" by Rafael Krux (CC BY 4.0) — seamless 64s upbeat motivational loop.
 */
export default function StickyEnquire({
  onEnquireClick,
  whatsappUrl = BUSINESS_INFO.whatsappUrl,
}) {
  const audioRef = useRef(null);
  const fadeRafRef = useRef(null);
  const fadeTimerRef = useRef(null);
  const userMutedRef = useRef(false);
  const pausedByVisibilityRef = useRef(false);
  const currentLevelRef = useRef(0);

  const [userMuted, setUserMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const cancelFade = useCallback(() => {
    if (fadeRafRef.current) {
      window.cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = null;
    }
    if (fadeTimerRef.current) {
      window.clearTimeout(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
  }, []);

  const setOutputLevel = useCallback((audio, level) => {
    const clamped = Math.max(0, Math.min(1, level));
    currentLevelRef.current = clamped;
    const graph = audioGraphMap.get(audio);
    if (graph?.gainNode && graph.ctx.state === 'running') {
      graph.gainNode.gain.setValueAtTime(clamped, graph.ctx.currentTime);
      return;
    }
    audio.volume = clamped;
  }, []);

  const fadeToLevel = useCallback(
    (audio, targetLevel, durationMs, onComplete) => {
      cancelFade();

      const graph = audioGraphMap.get(audio);
      if (graph?.gainNode && graph.ctx.state === 'running') {
        const now = graph.ctx.currentTime;
        const startGain = Math.max(0.0001, currentLevelRef.current);
        graph.gainNode.gain.cancelScheduledValues(now);
        graph.gainNode.gain.setValueAtTime(startGain, now);
        graph.gainNode.gain.linearRampToValueAtTime(
          Math.max(0, targetLevel),
          now + durationMs / 1000
        );
        currentLevelRef.current = targetLevel;
        if (onComplete) {
          fadeTimerRef.current = window.setTimeout(() => {
            fadeTimerRef.current = null;
            onComplete();
          }, durationMs);
        }
        return;
      }

      const startLevel = currentLevelRef.current;
      const startTime = performance.now();

      const step = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        // Smooth cubic ease-out for natural audio fade
        const eased = 1 - Math.pow(1 - progress, 3);
        const nextLevel = startLevel + (targetLevel - startLevel) * eased;
        setOutputLevel(audio, nextLevel);

        if (progress < 1) {
          fadeRafRef.current = window.requestAnimationFrame(step);
        } else {
          fadeRafRef.current = null;
          if (onComplete) onComplete();
        }
      };

      fadeRafRef.current = window.requestAnimationFrame(step);
    },
    [cancelFade, setOutputLevel]
  );

  const startSmoothPlayback = useCallback(
    (fromGesture = false) => {
      const audio = audioRef.current;
      if (!audio || userMutedRef.current) return;

      if (fromGesture) {
        getOrUnlockAudioGraph(audio);
      }

      if (!audio.paused) {
        if (currentLevelRef.current < TARGET_VOLUME * 0.9) {
          fadeToLevel(audio, TARGET_VOLUME, FADE_IN_MS);
        }
        return;
      }

      // Always start at zero volume so playback fades in smoothly without popping
      setOutputLevel(audio, 0);
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            if (userMutedRef.current) {
              audio.pause();
              return;
            }
            if (fromGesture) {
              getOrUnlockAudioGraph(audio);
            }
            pausedByVisibilityRef.current = false;
            fadeToLevel(audio, TARGET_VOLUME, FADE_IN_MS);
          })
          .catch(() => {
            // Browser requires a user gesture before starting unmuted audio
          });
      }
    },
    [fadeToLevel, setOutputLevel]
  );

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    audio.loop = true;
    audio.muted = false;
    setOutputLevel(audio, 0);

    const handlePlay = () => {
      if (!userMutedRef.current) setIsPlaying(true);
    };
    const handlePause = () => setIsPlaying(false);
    const handleLoadedData = () => {
      if (!userMutedRef.current) {
        startSmoothPlayback(false);
      }
    };
    const handleEnded = () => {
      if (userMutedRef.current) return;
      audio.currentTime = 0;
      startSmoothPlayback(false);
    };
    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') {
        if (!audio.paused && !userMutedRef.current) {
          pausedByVisibilityRef.current = true;
          fadeToLevel(audio, 0, FADE_OUT_MS, () => {
            audio.pause();
          });
        }
      } else if (
        document.visibilityState === 'visible' &&
        !userMutedRef.current &&
        pausedByVisibilityRef.current
      ) {
        startSmoothPlayback(false);
      }
    };

    const gestureEvents = ['pointerdown', 'touchstart', 'mousedown', 'keydown', 'click'];
    const handleFirstGesture = (event) => {
      if (userMutedRef.current) return;
      // Let direct clicks on the music button go straight to toggleMusic without double-firing
      if (
        event?.target &&
        typeof event.target.closest === 'function' &&
        event.target.closest('[data-music-toggle="true"]')
      ) {
        return;
      }
      startSmoothPlayback(true);
    };

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('loadeddata', handleLoadedData);
    audio.addEventListener('canplay', handleLoadedData);
    document.addEventListener('visibilitychange', handleVisibility);

    startSmoothPlayback(false);
    gestureEvents.forEach((evt) =>
      window.addEventListener(evt, handleFirstGesture, { capture: true, passive: true })
    );

    return () => {
      cancelFade();
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('loadeddata', handleLoadedData);
      audio.removeEventListener('canplay', handleLoadedData);
      document.removeEventListener('visibilitychange', handleVisibility);
      gestureEvents.forEach((evt) =>
        window.removeEventListener(evt, handleFirstGesture, { capture: true })
      );
    };
  }, [cancelFade, fadeToLevel, setOutputLevel, startSmoothPlayback]);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused && !userMutedRef.current) {
      userMutedRef.current = true;
      pausedByVisibilityRef.current = false;
      setUserMuted(true);
      setIsPlaying(false);
      fadeToLevel(audio, 0, FADE_OUT_MS, () => {
        if (userMutedRef.current) {
          audio.pause();
        }
      });
      return;
    }

    userMutedRef.current = false;
    pausedByVisibilityRef.current = false;
    setUserMuted(false);
    startSmoothPlayback(true);
  };

  const soundEnabled = !userMuted;
  const musicLabel = isPlaying
    ? 'Mute background music'
    : soundEnabled
      ? 'Play subtle background music'
      : 'Turn on background music';

  const desktopTitle = isPlaying
    ? 'Background Music On (Subtle Ambient Level) — Click to Mute'
    : soundEnabled
      ? 'Click anywhere or tap here to start subtle background music'
      : 'Music Muted — Click to Play';

  const desktopText = isPlaying
    ? 'Sound On'
    : soundEnabled
      ? 'Play Music'
      : 'Sound Off';

  return (
    <>
      <audio
        ref={audioRef}
        src={motivationLoopAudio}
        loop
        preload="auto"
        aria-label="Motivational background music loop — Inspiring Teaser by Rafael Krux (CC BY 4.0)"
      />

      {/* Desktop Fixed Floating Action Dock */}
      <div className="sticky-dock-desktop" aria-label="Quick enquiry and audio actions">
        <button
          type="button"
          data-music-toggle="true"
          className={`music-fab ${
            isPlaying ? 'music-fab--playing' : soundEnabled ? 'music-fab--ready' : ''
          }`}
          onClick={toggleMusic}
          aria-label={musicLabel}
          aria-pressed={isPlaying}
          title={desktopTitle}
        >
          {isPlaying ? (
            <span className="music-eq" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          ) : soundEnabled ? (
            <FaVolumeUp className="music-fab__icon" aria-hidden="true" />
          ) : (
            <FaVolumeMute className="music-fab__icon" aria-hidden="true" />
          )}
          <span className="music-fab__label">{desktopText}</span>
        </button>

        <button
          type="button"
          className="sticky-enquire-pill"
          onClick={onEnquireClick}
        >
          <FaPaperPlane aria-hidden="true" />
          <span>Enquire Now</span>
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-fab"
          aria-label="Chat with Prime Academy on WhatsApp"
        >
          <FaWhatsapp className="whatsapp-fab__icon" aria-hidden="true" />
          <span className="whatsapp-fab__label">WhatsApp</span>
        </a>
      </div>

      {/* Mobile Fixed Bottom Bar (360px+ friendly) */}
      <div className="sticky-bar-mobile glass-dark" aria-label="Mobile quick actions">
        <button
          type="button"
          data-music-toggle="true"
          className={`sticky-bar-mobile__icon-btn sticky-bar-mobile__icon-btn--music ${
            isPlaying ? 'is-playing' : ''
          }`}
          onClick={toggleMusic}
          aria-label={musicLabel}
          aria-pressed={isPlaying}
        >
          {isPlaying ? (
            <span className="music-eq" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          ) : soundEnabled ? (
            <FaVolumeUp aria-hidden="true" />
          ) : (
            <FaVolumeMute aria-hidden="true" />
          )}
        </button>

        <a
          href={`tel:${BUSINESS_INFO.phones[0].raw}`}
          className="sticky-bar-mobile__icon-btn"
          aria-label={`Call ${BUSINESS_INFO.phones[0].display}`}
        >
          <FaPhoneAlt aria-hidden="true" />
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="sticky-bar-mobile__icon-btn sticky-bar-mobile__icon-btn--wa"
          aria-label="Chat on WhatsApp"
        >
          <FaWhatsapp aria-hidden="true" />
        </a>

        <Button
          variant="primary"
          size="sm"
          className="sticky-bar-mobile__cta"
          onClick={onEnquireClick}
        >
          Enquire Now
        </Button>
      </div>
    </>
  );
}

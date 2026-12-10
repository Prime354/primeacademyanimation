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

// Subtle, studio-grade ambient background level (~13% linear gain so music stays
// warm and uplifting without overpowering reading or form interaction).
const TARGET_VOLUME = 0.13;
const FADE_IN_MS = 850;
const FADE_OUT_MS = 260;

// Preload the audio file at module evaluation so it begins buffering immediately.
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

// Feature-detect whether HTMLAudioElement.volume is read-only (true on iPhone/iPad iOS Safari).
let cachedVolumeReadOnly = null;
function isAudioVolumeReadOnly() {
  if (cachedVolumeReadOnly !== null) return cachedVolumeReadOnly;
  if (typeof document === 'undefined') return false;
  try {
    const probe = document.createElement('audio');
    probe.volume = 0.5;
    cachedVolumeReadOnly = probe.volume === 1;
  } catch (_) {
    cachedVolumeReadOnly = false;
  }
  return cachedVolumeReadOnly;
}

// Track Web Audio graph per <audio> element so createMediaElementSource is never called twice.
const audioGraphMap = new WeakMap();

/**
 * On iOS/iPadOS Safari (where audio.volume is read-only 1.0), create and resume
 * AudioContext + GainNode synchronously inside a trusted user gesture BEFORE audio.play()
 * so volume stays at a gentle 13% instead of blasting at 100%.
 */
function ensureIosGainGraph(audio) {
  if (typeof window === 'undefined' || !isAudioVolumeReadOnly()) return null;

  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;

  // Politely mix background music with system/ambient audio on iOS 17+
  try {
    if (window.navigator?.audioSession && window.navigator.audioSession.type !== 'ambient') {
      window.navigator.audioSession.type = 'ambient';
    }
  } catch (_) {
    // Ignore unsupported audioSession
  }

  let graph = audioGraphMap.get(audio);
  if (!graph) {
    try {
      const ctx = new AudioCtx();
      const source = ctx.createMediaElementSource(audio);
      const gainNode = ctx.createGain();
      gainNode.gain.setValueAtTime(0.0001, ctx.currentTime);
      source.connect(gainNode);
      gainNode.connect(ctx.destination);
      audio.volume = 1;
      graph = { ctx, source, gainNode };
      audioGraphMap.set(audio, graph);
    } catch (_) {
      return null;
    }
  }

  if (graph.ctx.state === 'suspended') {
    graph.ctx.resume().catch(() => {});
  }

  return graph;
}

/**
 * Sticky "Enquire Now" + WhatsApp + Motivational Loop Music Experience:
 * - Mounted directly at root viewport level so it stays fixed across Animation, Gaming & VFX pages.
 * - Music is ALWAYS ON by default when opening the site, providing a single Mute/Unmute toggle.
 * - Optimized across Desktop, Android Chrome, and iPhone iOS Safari (preloaded audio, smooth 850ms fade-in
 *   to 13% ambient level, iOS Web Audio GainNode volume control, and trusted touchend/click gesture unlock).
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
    if (graph?.gainNode) {
      graph.gainNode.gain.setValueAtTime(clamped, graph.ctx.currentTime);
      return;
    }
    if (!isAudioVolumeReadOnly()) {
      audio.volume = clamped;
    }
  }, []);

  const fadeToLevel = useCallback(
    (audio, targetLevel, durationMs, onComplete) => {
      cancelFade();

      const graph = audioGraphMap.get(audio);
      if (graph?.gainNode) {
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
        ensureIosGainGraph(audio);
      }

      // If already audibly playing, just ensure volume reaches target smoothly
      if (!audio.paused && !audio.muted) {
        if (currentLevelRef.current < TARGET_VOLUME * 0.9) {
          fadeToLevel(audio, TARGET_VOLUME, FADE_IN_MS);
        }
        return;
      }

      audio.muted = false;
      setOutputLevel(audio, 0);
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            if (userMutedRef.current || audio.muted) {
              audio.pause();
              return;
            }
            pausedByVisibilityRef.current = false;
            setIsPlaying(true);
            fadeToLevel(audio, TARGET_VOLUME, fromGesture ? 650 : FADE_IN_MS);
          })
          .catch(() => {
            // Browser blocked unmuted autoplay before first tap: pre-roll silently muted
            // so the audio buffer stays warmed for 0ms instant unmute on first tap.
            if (!fromGesture && !userMutedRef.current && audio.paused) {
              audio.muted = true;
              const mutedPromise = audio.play();
              if (mutedPromise && typeof mutedPromise.catch === 'function') {
                mutedPromise.catch(() => {});
              }
            }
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
      if (!userMutedRef.current && !audio.muted) {
        setIsPlaying(true);
      }
    };

    const handlePause = () => {
      setIsPlaying(false);
    };

    const handleLoadedData = () => {
      if (!userMutedRef.current && (audio.paused || audio.muted)) {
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
        if (!audio.paused && !audio.muted && !userMutedRef.current) {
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

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('loadeddata', handleLoadedData);
    audio.addEventListener('canplay', handleLoadedData);
    document.addEventListener('visibilitychange', handleVisibility);

    startSmoothPlayback(false);

    return () => {
      cancelFade();
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('loadeddata', handleLoadedData);
      audio.removeEventListener('canplay', handleLoadedData);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [cancelFade, fadeToLevel, setOutputLevel, startSmoothPlayback]);

  // Arm trusted gesture unlock listeners whenever audio is unmuted but still awaiting browser activation
  useEffect(() => {
    if (userMuted || isPlaying) return undefined;

    const gestureEvents = ['touchend', 'pointerup', 'click', 'keydown'];
    const handleGestureUnlock = (event) => {
      if (userMutedRef.current) return;
      if (
        event?.target &&
        typeof event.target.closest === 'function' &&
        event.target.closest('[data-music-toggle="true"]')
      ) {
        return;
      }
      startSmoothPlayback(true);
    };

    gestureEvents.forEach((evt) =>
      window.addEventListener(evt, handleGestureUnlock, { capture: true, passive: true })
    );

    return () => {
      gestureEvents.forEach((evt) =>
        window.removeEventListener(evt, handleGestureUnlock, { capture: true })
      );
    };
  }, [isPlaying, startSmoothPlayback, userMuted]);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!userMutedRef.current) {
      userMutedRef.current = true;
      pausedByVisibilityRef.current = false;
      setUserMuted(true);
      setIsPlaying(false);
      if (!audio.paused && !audio.muted) {
        fadeToLevel(audio, 0, FADE_OUT_MS, () => {
          if (userMutedRef.current) {
            audio.pause();
            audio.muted = true;
          }
        });
      } else {
        audio.pause();
        audio.muted = true;
      }
      return;
    }

    userMutedRef.current = false;
    pausedByVisibilityRef.current = false;
    setUserMuted(false);
    startSmoothPlayback(true);
  };

  const soundEnabled = !userMuted;
  const musicLabel = soundEnabled
    ? 'Mute background music'
    : 'Background music muted — tap to unmute';

  const desktopTitle = soundEnabled
    ? 'Mute background music'
    : 'Muted — Tap to unmute';

  return (
    <>
      <audio
        ref={audioRef}
        src={motivationLoopAudio}
        autoPlay
        loop
        playsInline
        x-webkit-airplay="deny"
        preload="auto"
        aria-label="Motivational background music loop — Inspiring Teaser by Rafael Krux (CC BY 4.0)"
      />

      {/* Desktop Fixed Floating Action Dock */}
      <div className="sticky-dock-desktop" aria-label="Quick enquiry and audio actions">
        <button
          type="button"
          data-music-toggle="true"
          className={`music-fab ${soundEnabled ? 'music-fab--playing' : ''}`}
          onClick={toggleMusic}
          aria-label={musicLabel}
          aria-pressed={userMuted}
          title={desktopTitle}
        >
          {soundEnabled && isPlaying ? (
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
          <span className="music-fab__label">
            {soundEnabled ? 'Mute' : 'Muted'}
          </span>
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

      {/* Mobile Fixed Bottom Bar (Android & iPhone Safe-Area Friendly) */}
      <div className="sticky-bar-mobile glass-dark" aria-label="Mobile quick actions">
        <button
          type="button"
          data-music-toggle="true"
          className={`sticky-bar-mobile__icon-btn sticky-bar-mobile__icon-btn--music ${
            soundEnabled ? 'is-playing' : ''
          }`}
          onClick={toggleMusic}
          aria-label={musicLabel}
          aria-pressed={userMuted}
          title={desktopTitle}
        >
          {soundEnabled && isPlaying ? (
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

import React, { useEffect, useState } from 'react';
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

const TARGET_VOLUME = 0.24;
const GESTURE_EVENTS = [
  'pointerdown',
  'mousedown',
  'touchstart',
  'touchend',
  'click',
  'keydown',
  'wheel',
];

// Create and warm a single module-level Audio instance immediately when JS loads
// (before React mounts) so playback begins with zero component-mount delay.
let sharedAudio = null;
let sharedUserMuted = false;

function removeGestureUnlockListeners() {
  if (typeof window === 'undefined') return;
  GESTURE_EVENTS.forEach((evt) =>
    window.removeEventListener(evt, handleGestureUnlock, { capture: true })
  );
}

function tryStartSharedAudio() {
  if (!sharedAudio || sharedUserMuted || !sharedAudio.paused) return;
  const playPromise = sharedAudio.play();
  if (playPromise && typeof playPromise.catch === 'function') {
    playPromise.catch(() => {
      // Mobile browsers require a tap/click before unmuted audio starts
    });
  }
}

function handleGestureUnlock(event) {
  if (
    event?.target &&
    typeof event.target.closest === 'function' &&
    event.target.closest('[data-music-toggle="true"]')
  ) {
    return;
  }
  tryStartSharedAudio();
}

if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  const existingPreload = document.querySelector('link[href*="prime-motivation-loop"]');
  if (!existingPreload) {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'audio';
    link.href = motivationLoopAudio;
    link.setAttribute('fetchpriority', 'high');
    document.head.appendChild(link);
  }

  sharedAudio = new Audio(motivationLoopAudio);
  sharedAudio.loop = true;
  sharedAudio.preload = 'auto';
  sharedAudio.muted = false;
  sharedAudio.volume = TARGET_VOLUME;
  sharedAudio.setAttribute('playsinline', '');
  sharedAudio.setAttribute('x-webkit-airplay', 'deny');

  sharedAudio.addEventListener('play', removeGestureUnlockListeners);
  sharedAudio.addEventListener('loadeddata', tryStartSharedAudio);
  sharedAudio.addEventListener('canplay', tryStartSharedAudio);
  sharedAudio.addEventListener('ended', () => {
    if (sharedUserMuted || !sharedAudio) return;
    sharedAudio.currentTime = 0;
    tryStartSharedAudio();
  });

  // Attempt immediate playback and pre-arm gesture listeners before React renders
  tryStartSharedAudio();
  GESTURE_EVENTS.forEach((evt) =>
    window.addEventListener(evt, handleGestureUnlock, { passive: true, capture: true })
  );
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      tryStartSharedAudio();
    }
  });
}

/**
 * Sticky "Enquire Now" + WhatsApp + Motivational Loop Music Experience:
 * - Mounted directly at root viewport level so it stays fixed while scrolling across Animation, Gaming & VFX pages.
 * - Music is preloaded in <head> and started at module boot (before React mounts) for instant playback,
 *   with a clean Sound On / Music Off toggle button.
 *
 * Audio track: "Inspiring Teaser" by Rafael Krux (CC BY 4.0) — seamless 64s upbeat motivational loop.
 */
export default function StickyEnquire({
  onEnquireClick,
  whatsappUrl = BUSINESS_INFO.whatsappUrl,
}) {
  const [userMuted, setUserMuted] = useState(sharedUserMuted);
  const [isPlaying, setIsPlaying] = useState(
    Boolean(sharedAudio && !sharedAudio.paused && !sharedAudio.muted)
  );

  useEffect(() => {
    if (!sharedAudio) return undefined;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    sharedAudio.addEventListener('play', handlePlay);
    sharedAudio.addEventListener('pause', handlePause);
    setIsPlaying(!sharedAudio.paused);

    return () => {
      sharedAudio.removeEventListener('play', handlePlay);
      sharedAudio.removeEventListener('pause', handlePause);
    };
  }, []);

  const toggleMusic = () => {
    if (!sharedAudio) return;

    if (!sharedAudio.paused) {
      sharedUserMuted = true;
      sharedAudio.pause();
      setUserMuted(true);
      return;
    }

    sharedUserMuted = false;
    sharedAudio.muted = false;
    sharedAudio.volume = TARGET_VOLUME;
    setUserMuted(false);
    const playPromise = sharedAudio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  };

  const soundEnabled = !userMuted;
  const musicLabel = soundEnabled
    ? 'Stop motivational background music'
    : 'Turn on motivational background music';

  return (
    <>
      {/* Desktop Fixed Floating Action Dock */}
      <div className="sticky-dock-desktop" aria-label="Quick enquiry and audio actions">
        <button
          type="button"
          data-music-toggle="true"
          className={`music-fab ${soundEnabled ? 'music-fab--playing' : ''}`}
          onClick={toggleMusic}
          aria-label={musicLabel}
          aria-pressed={soundEnabled}
          title={
            soundEnabled
              ? 'Sound Always On — Click to Stop Music'
              : 'Music Stopped — Click to Play'
          }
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
          <span className="music-fab__label">
            {soundEnabled ? 'Sound On' : 'Music Off'}
          </span>
        </button>

        <button
          type="button"
          className="sticky-enquire-pill"
          onClick={onEnquireClick}
        >
          <FaPaperPlane aria-hidden="true" />
          <span>Book Free Demo</span>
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
          aria-pressed={soundEnabled}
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
          Book Free Demo
        </Button>
      </div>
    </>
  );
}

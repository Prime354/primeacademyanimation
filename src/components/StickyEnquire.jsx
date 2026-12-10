import React, { useEffect, useRef, useState } from 'react';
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

// Preload the audio track early so playback starts without buffering delay.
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

/**
 * Sticky "Enquire Now" + WhatsApp + Motivational Loop Music Experience:
 * - Mounted directly at root viewport level so it stays fixed while scrolling across Animation, Gaming & VFX pages.
 * - Music defaults to ON whenever the website opens (64s seamless loop, attempts immediate playback
 *   and unlocks on first click/tap/keypress/wheel across Desktop, Android & iPhone) with a clean
 *   Sound On / Music Off toggle button.
 *
 * Audio track: "Inspiring Teaser" by Rafael Krux (CC BY 4.0) — seamless 64s upbeat motivational loop.
 */
export default function StickyEnquire({
  onEnquireClick,
  whatsappUrl = BUSINESS_INFO.whatsappUrl,
}) {
  const audioRef = useRef(null);
  const [userMuted, setUserMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    audio.volume = 0.24;
    audio.muted = false;
    audio.loop = true;
    audio.autoplay = true;

    const tryStartAudio = () => {
      if (userMuted || !audio.paused) return;
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Mobile browsers (Android/iPhone) require a user tap/click before unmuted audio starts
        });
      }
    };

    const handleEnded = () => {
      if (userMuted) return;
      audio.currentTime = 0;
      tryStartAudio();
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        tryStartAudio();
      }
    };

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('loadeddata', tryStartAudio);
    audio.addEventListener('canplay', tryStartAudio);

    const gestureEvents = ['pointerdown', 'mousedown', 'touchstart', 'touchend', 'click', 'keydown', 'wheel'];

    if (userMuted) {
      audio.pause();
    } else {
      tryStartAudio();
      gestureEvents.forEach((evt) =>
        window.addEventListener(evt, tryStartAudio, { passive: true })
      );
      document.addEventListener('visibilitychange', handleVisibility);
    }

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('loadeddata', tryStartAudio);
      audio.removeEventListener('canplay', tryStartAudio);
      gestureEvents.forEach((evt) => window.removeEventListener(evt, tryStartAudio));
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [userMuted]);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    // If audio is already audibly playing, user explicitly wants to stop/mute it
    if (!audio.paused) {
      audio.pause();
      setUserMuted(true);
      return;
    }

    // Otherwise turn/keep sound ON and start playing immediately inside this user tap
    setUserMuted(false);
    audio.muted = false;
    audio.volume = 0.24;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  };

  const soundEnabled = !userMuted;
  const musicLabel = !userMuted
    ? 'Stop motivational background music'
    : 'Turn on motivational background music';

  return (
    <>
      <audio
        ref={audioRef}
        src={motivationLoopAudio}
        autoPlay={!userMuted}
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
          Enquire Now
        </Button>
      </div>
    </>
  );
}

import React, { useContext, useEffect, useRef, useState } from "react";
import { AudioPlayerContext } from "../../context/AudioPlayerContext";
import styles from "./AudioPlayer.module.css";

export default function AudioPlayer() {
  const {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    togglePlay,
    seekTo,
    setVolume,
    closePlayer,
    playerVisible,
  } = useContext(AudioPlayerContext);

  const [localTime, setLocalTime] = useState(0);
  const [seeking, setSeeking] = useState(false);
  const progressRef = useRef(null);

  useEffect(() => {
        if (!seeking) setLocalTime(currentTime || 0);
    }, [currentTime, seeking]);

  function onSeekStart() {
        setSeeking(true);
    }
  function onSeekChange(e) {
        { setLocalTime(Number(e.target.value)); }
    }
  function onSeekEnd(e) {
        const v = Number(e.target.value);
        setSeeking(false);
      seekTo(v);
    }

  function formatTime(sec) {
        if (!sec || isNaN(sec)) return "0:00";
        const s = Math.floor(sec % 60).toString().padStart(2, "0");
        const m = Math.floor(sec / 60);
        return `${m}:${s}`;
    }

    if (!currentTrack || !playerVisible) return null;

    return (
    <div className={styles.player} role="region" aria-label="Audio player">
      <div className={styles.left}>
            <div className={styles.trackTitle}>
                <div className={styles.episodeTitle} title={currentTrack.title}>{currentTrack.title}</div>
                {currentTrack.meta?.showTitle && <div className={styles.showTitle}>{currentTrack.meta.showTitle}</div>}
            </div>
      </div>

      <div className={styles.controls}>
            <button className={styles.playBtn} onClick={togglePlay} aria-label={isPlaying ? "Pause" : "Play"}>
                {isPlaying ? "❚❚" : "▶"}
            </button>

            <div className={styles.progressWrap}>
                <input
                    ref={progressRef}
                    className={styles.progress}
                    type="range"
                    min={0}
                    max={duration || 0}
                    step="0.1"
                    value={localTime}
                    onMouseDown={onSeekStart}
                    onTouchStart={onSeekStart}
                    onChange={onSeekChange}
                    onMouseUp={onSeekEnd}
                    onTouchEnd={onSeekEnd}
                    aria-label="Seek"
                />
                <div className={styles.time}>
                    <span>{formatTime(localTime)}</span>
                    <span>{formatTime(duration)}</span>
                </div>
            </div>
      </div>

       <div className={styles.right}>
            <label className={styles.volumeLabel}>
                <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.01}
                    defaultValue={1}
                    onChange={(e) => setVolume(Number(e.target.value))}
                    aria-label="Volume"
                />
            </label>

            <button
            className={styles.closeBtn}
            onClick={closePlayer}
            aria-label="Close audio player"
            title="Close player"
            >
                ✕
            </button>
      </div>
    </div>
  );
}
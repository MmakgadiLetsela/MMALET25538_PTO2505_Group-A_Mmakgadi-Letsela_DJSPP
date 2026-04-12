import React, { useContext } from "react";
import { AudioPlayerContext } from "../../context/AudioPlayerContext.jsx";
import styles from "./PlayButton.module.css"

export default function PlayButton({ track, small = false }) {
    const { playTrack, togglePlay, currentTrack, isPlaying } = useContext(AudioPlayerContext);

    const isCurrent = currentTrack?.id === track.id;
    const playing = isCurrent && isPlaying;

    function onClick(e) {
        e.stopPropagation();
        if (isCurrent) {
            togglePlay();
            return;
        }
        playTrack(track, { startAt: 0, autoplay: true });
    }

    return (
        <button
        className={`${styles.btn} ${small ? styles.small : ""} ${playing ? styles.playing : ""}`}
        onClick={onClick}
        aria-pressed={playing}
        aria-label={playing ? "Pause" : `Play ${track.title}`}
        title={playing ? "Pause" : "Play"}
        >
            {playing ? "❚❚" : "▶"}
        </button>
    );
}
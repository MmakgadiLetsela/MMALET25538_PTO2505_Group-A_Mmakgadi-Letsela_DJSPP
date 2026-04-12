import React, { createContext, useCallback, useEffect, useMemo, useRef, useState } from "react";


export const AudioPlayerContext = createContext({
    playTrack: () => {},
    pause: () => {},
    resume: () => {},
    togglePlay: () => {},
    seekTo: () => {},
    setVolume: () => {},
    closePlayer: () => {},
    openPlayer: () => {},
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    currentTrack: null,
    volume: 1,
    playerVisible: true,
});

const AUDIO_PLAYER_STATE_KEY = "app_audio_player_v1";

export function AudioPlayerProvider({ children }) {
    const audioRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [currentTrack, setCurrentTrack] = useState(null);
    const [volume, setVolumeState] = useState(1);
    
    const [playerVisible, setPlayerVisible] = useState(() => {
        try {
            const raw = localStorage.getItem(AUDIO_PLAYER_STATE_KEY);
            if (!raw) return true;
            const parsed = JSON.parse(raw);
            return parsed?.playerVisible !== false;
        } catch {
            return true;
        }
    });

    useEffect(() => {
        const a = new Audio();
        a.preload = "metadata";
        a.crossOrigin = "anonymous";
        audioRef.current = a;

        function onTimeUpdate() {
            setCurrentTime(a.currentTime || 0);
        }
        function onDurationChange() {
            setDuration(a.duration || 0);
        }
        function onEnded() {
            setIsPlaying(false);
        }
        function onPlay() {
            setIsPlaying(true);
        }
        function onPause() {
            setIsPlaying(false);
        }

        a.addEventListener("timeupdate", onTimeUpdate);
        a.addEventListener("durationchange", onDurationChange);
        a.addEventListener("ended", onEnded);
        a.addEventListener("play", onPlay);
        a.addEventListener("pause", onPause);

        try {
            const raw = localStorage.getItem(AUDIO_PLAYER_STATE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed?.currentTrack?.src) {
                    setCurrentTrack(parsed.currentTrack);
                    a.src = parsed.currentTrack.src;
                    a.currentTime = parsed.currentTime || 0;
                    setCurrentTime(parsed.currentTime || 0);
                    setDuration(a.duration || 0);
                    if (parsed.isPlaying) {
                        a.play().catch(() => {});
                    }
                }
                if (typeof parsed.volume === "number"){
                    a.volume = parsed.volume;
                    setVolumeState(parsed.volume);
                }
            }
        } catch (e) {}

        return () => {
            a.pause();
            a.removeAttribute("src");
            a.load();
            a.removeEventListener("timeupdate", onTimeUpdate);
            a.removeEventListener("durationchange", onDurationChange);
            a.removeEventListener("ended", onEnded);
            a.removeEventListener("play", onPlay);
            a.removeEventListener("pause", onPause);
            audioRef.current = null;
        }
    }, []);

    useEffect(() => {
        try {
            const payload = {
                currentTrack,
                currentTime,
                isPlaying,
                volume,
                playerVisible,
            };
            localStorage.setItem(AUDIO_PLAYER_STATE_KEY, JSON.stringify(payload));
        } catch (e) {} 
    }, [currentTrack, currentTime, isPlaying, volume, playerVisible]);

    const playTrack = useCallback((track, { startAt = 0, autoplay = true } = {}) => {
        const a = audioRef.current;
        if (!a || !track?.src) return;

        const sameTrack = currentTrack?.id === track.id;
        if (!sameTrack) {
            a.pause();
            a.src = track.src;
            a.currentTime = startAt || 0;
            setCurrentTrack(track);
            setCurrentTime(a.currentTime || 0);
            setDuration(a.duration || 0);
        } else if (typeof startAt === "number") {
            a.currentTime = startAt;
            setCurrentTime(a.currentTime || 0);
        }

        if (autoplay) {
            a.play().catch(() => {});
        }
        setPlayerVisible(true);
    }, [currentTrack]);

    const pause = useCallback(() => {
        const a = audioRef.current;
        if (!a) return;
        a.pause();
    }, []);

    const resume = useCallback(() => {
        const a = audioRef.current;
        if (!a) return;
        a.play().catch(() => {});
    }, []);

    const togglePlay = useCallback(() => {
        const a = audioRef.current;
        if (!a) return;
        if (a.paused) a.play().catch(() => {});
        else a.pause();
    }, []);

    const seekTo = useCallback((seconds) => {
        const a = audioRef.current;
        if (!a) return;
        a.currentTime = Math.max(0, Math.min(seconds, a.duration || seconds));
        setCurrentTime(a.currentTime || 0);
    }, []);

    const setVolume = useCallback((v) => {
        const a = audioRef.current;
        if (!a) return;
        const vol = Math.max(0, Math.min(1, v));
        a.volume = vol;
        setVolumeState(vol);
    }, []);

    const closePlayer = useCallback(() => {
        const a = audioRef.current;
        if (a && !a.paused) a.pause();
        setPlayerVisible(false);
    }, []);

    const openPlayer = useCallback(() => {
        setPlayerVisible(true);
    }, []);

    useEffect(() => {
        function onBeforeUnload(e) {
            if (!playerVisible) return undefined;
            if (audioRef.current && !audioRef.current.paused) {
                const confirmationMessage ="Audio is playing. Are you sure you want to leave?";
                e.preventDefault();
                e.returnValue = confirmationMessage;
                return confirmationMessage;
            }
            return undefined;
        }
        window.addEventListener("beforeunload", onBeforeUnload);
        return () => window.removeEventListener("beforeunload", onBeforeUnload);
    }, [playerVisible]);

    const value = useMemo(
        () => ({
            playTrack,
            pause,
            resume,
            togglePlay,
            seekTo,
            setVolume,
            closePlayer,
            openPlayer,
            isPlaying,
            currentTime,
            duration,
            currentTrack,
            volume,
            playerVisible,
        }),
        [playTrack, pause, resume, togglePlay, seekTo, setVolume,openPlayer, closePlayer, isPlaying, currentTime, duration, currentTrack, volume, playerVisible]
    );
    return <AudioPlayerContext.Provider value={value}>{children}</AudioPlayerContext.Provider>
}
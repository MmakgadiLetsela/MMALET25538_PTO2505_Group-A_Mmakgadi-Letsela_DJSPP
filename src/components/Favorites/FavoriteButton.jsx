



import React, { useContext } from "react";
import { FavoritesContext } from "../../context/FavouritesContext.jsx";
import styles from "./FavoriteButton.module.css";


export default function FavoriteButton({ episode, small = false }) {
    const { isFavorited , addFavorite, removeFavorite } = useContext(FavoritesContext);
    

    const episodeId =
    `${episode.showId}-S${episode.season}-E${episode.episode}`;
    const fav = isFavorited(episodeId);

    function onToggle(e) {
        e.stopPropagation();
        if (fav) {
            removeFavorite(episodeId);
        } else {
            addFavorite({
                episodeId,
                showId: episode.showId,
                showTitle: episode.showTitle,
                season: episode.season,
                episode: episode.episode,
                episodeTitle: episode.title,
            });
        }
    }

    return (
        <button
        className={`${styles.btn} ${small ? styles.small : ""} ${fav ? styles.active: ""}`}
        onClick={onToggle}
        aria-pressed={fav}
        aria-label={fav ? "Unfavorite episode" : "Add episode to favorites"}
        title={fav ? "Unfavorite" : "Add to favorites"}
        >
            {fav ? (
                <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <circle cx="8" cy="8" r="3" />
                    <circle cx="16" cy="8" r="3" />
                   <path d="M6 12 L12 20 L18 12 Z" /> 
                </svg>
            ) : (
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.5" />
                    <circle cx="16" cy="8" r="3" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M6 12 L12 20 L18 12 Z" stroke="currentColor" strokeWidth="1.5" fill="none" />
                </svg>
            )}
        </button>
    );
}
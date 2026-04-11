



import React, { useContext } from "react";
import { FavoritesContext } from "../../context/FavouritesContext.jsx";
import styles from "./FavoriteButton.module.css";


export default function FavoriteButton({ episode, small = false }) {
    const { isFavorited , addFavorite, removeFavorite } = useContext(FavoritesContext);
    const fav = isFavorited(episode.id);

    const episodeId =
    `${episode.showId}-S${episode.season}-E${episode.episode}`;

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
                <svg width="18" height="18" viewBox="0 0 24 24" fill="pink" aria-hidden>
                   <path d="M12 21s-7-4.35-9-7.2C1.5 11.2 3 7 6 5.5 8 4.5 10.5 5 12 7c1.5-2 4-2.5 6-1.5 3 1.5 4.5 5.7 3 8.3C19 16.65 12 21 12 21z" /> 
                </svg>
            ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                    <path d="M20.8 8.6c-.9-3-4.1-4.6-7-3.4-1.1.5-2 1.4-2.8 2.4-.8-1-1.7-1.9-2.8-2.4-2.9-1.2-6.1.4-7 3.4-.9 3 0 6.6 3 9.2 3 2.6 7.8 4.8 8.8 5.2.9-.4 5.8-2.6 8.8-5.2 3-2.6 3.9-6.2 3-9.2z" />
                </svg>
            )}
        </button>
    );
}
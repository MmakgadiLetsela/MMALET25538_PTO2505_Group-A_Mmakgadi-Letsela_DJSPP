




import React, { useContext, useMemo, useState } from "react";
import { FavoritesContext } from "../context/FavouritesContext.jsx"
import FavoriteButton from "../components/Favorites/FavoriteButton.jsx";
import styles from "./FavoritesPage.module.css";

function groupByShow(favorites) {
    return favorites.reduce((acc, f) => {
        const key = f.showTitle || f.showId || "Unknown Show";
        if (!acc[key]) acc[key] = {showId: f.showId, episodes: [] };
        acc[key].episodes.push(f);
        return acc;
    }, {});
}

export default function FavoritesPage() {
    const { favorites = [], removeFavorite } = useContext(FavoritesContext);
    const [showSort, setShowSort] = useState("title-asc");
    const [episodeSort, setEpisodeSort] = useState("date-new");

    const grouped = useMemo(() => {
        const g = groupByShow(favorites);
        const shows = Object.keys(g).map((title) => ({ title, ...g[title] }));

        shows.sort((a, b) => 
            showSort === "title-asc" ? a.title.localeCompare(b.title) : b.title.localeCompare(a.title));
        shows.forEach((s) => {
            s.episodes.sort((x, y) => {
                if (episodeSort === "title-asc") return (x.episodeTitle || "").localeCompare(y.episodeTitle || "");
                if (episodeSort === "title-desc") return (y.episodeTitle || "").localeCompare(x.episodeTitle || "");
                if (episodeSort === "date-new") return new Date(y.addedAt) - new Date(x.addedAt);
                return new Date(x.addedAt) - new Date(y.addedAt);
            });
        });
        return shows;
    }, [favorites, showSort, episodeSort]);

    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <h2>Favorites</h2>
                <div className={styles.controls}>
                    <label>
                        Show sort:
                        <select value={showSort} onChange={(e) => setShowSort(e.target.value)}>
                            <option value="title-asc">Title A → Z</option>
                            <option value="title-desc">Title Z → A</option>
                        </select>
                    </label>

                    <label>
                        Episode sort:
                        <select value={episodeSort} onChange={(e) => setEpisodeSort(e.target.value)}>
                            <option value="date-new">Date added (new → old)</option>
                            <option value="date-old">Date added (old → new)</option>
                            <option value="title-asc">Title A → Z</option>
                            <option value="title-desc">Title Z → A</option>
                        </select>
                    </label>
                </div>
            </header>

            <main>
                {grouped.length === 0 ? (
                    <p className={styles.empty}>You have no favorites yet.</p>
                    ) : (
                    grouped.map((show) => (
                        <section key={show.showId || show.title} className={styles.showSection}>
                            <h3 className={styles.showTitle}>{show.title}</h3>
                            <div className={styles.episodeList}>
                                {show.episodes.map((ep) => (
                                    <article key={ep.episodeId} className={styles.episodeRow}>
                                        <div className={styles.episodeInfo}>
                                            <div className={styles.epTitle}>{ep.episodeTitle}</div>
                                            <div className={styles.epMeta}>
                                                Season {ep.season} • Episode {ep.episode} • Added {" "}{new Date(ep.addedAt).toLocaleString()}
                                            </div>
                                        </div>

                                        <div className={styles.actions}>
                                            <FavoriteButton
                                                episode={{
                                                id: ep.episodeId,
                                                title: ep.episodeTitle,
                                                showId: ep.showId,
                                                showTitle: ep.showTitle,
                                                season: ep.season,
                                                episode: ep.episode,
                                                }}
                                                small
                                            />
                                            <button
                                                className={styles.unfavBtn}
                                                onClick={() => removeFavorite(ep.episodeId)}
                                                aria-label="Remove from favorites"
                                                >
                                                Unfavourite
                                            </button>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </section>
                    ))
                )}
            </main>
        </div>
    );
}
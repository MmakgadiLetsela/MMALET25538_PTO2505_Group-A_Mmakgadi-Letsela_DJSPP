import { useState } from "react";
import { useNavigate } from "react-router-dom"; 
import styles from "./PodcastDetail.module.css";
import { formatDate } from "../../utils/formatDate";
import GenreTags from "../UI/GenreTags";
import FavoriteButton from "../Favorites/FavoriteButton";
import PlayButton from "../PlayButton/PlayButton.jsx";

export default function PodcastDetail({ podcast, genres }) {
  const [selectedSeasonIndex, setSelectedSeasonIndex] = useState(0);
  const season = podcast.seasons[selectedSeasonIndex];
  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      {/* Back Button */}
      <button className={styles.backButton} onClick={() => navigate(-1)}>
        ← Back
      </button>

      {/* Header */}
      <div className={styles.header}>
        <img src={podcast.image} alt="Podcast Cover" className={styles.cover} />
        <div>
          <h1 className={styles.title}>{podcast.title}</h1>
          <p className={styles.description}>{podcast.description}</p>

          <div className={styles.metaInfo}>
            <div className={styles.seasonInfo}>
              <div>
                <p>Genres</p>
                <GenreTags genres={genres} />
              </div>

              <div>
                <p>Last Updated:</p>
                <strong>{formatDate(podcast.updated)}</strong>
              </div>

              <div>
                <p>Total Seasons:</p>
                <strong>{podcast.seasons.length} Seasons</strong>
              </div>
              <div>
                <p>Total Episodes:</p>
                <strong>
                  {podcast.seasons.reduce((acc, s) => acc + s.episodes.length, 0)} Episodes
                </strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Season Details */}

      <div className={styles.seasonDetails}>
        <div className={styles.seasonIntro}>
          <div className={styles.left}>
            <img className={styles.seasonCover} src={season.image} alt={`Season ${selectedSeasonIndex + 1} cover`} />
            <div>
              <h3>
                Season {selectedSeasonIndex + 1}: {season.title}
              </h3>
              <p>{season.description}</p>
              <p className={styles.releaseInfo}>{season.episodes.length} Episodes</p>
            </div>
          </div>

          <select
            value={selectedSeasonIndex}
            onChange={(e) => setSelectedSeasonIndex(Number(e.target.value))}
            className={styles.dropdown}
          >
            {podcast.seasons.map((s, i) => (
              <option key={i} value={i}>
                Season {i + 1}
              </option>
            ))}
          </select>
        </div>
        <div className={styles.episodeList}>
          {season.episodes.map((ep, index) => {
          
            const episodeNumber = ep.episode ?? index + 1;
            const seasonNumber = ep.season ?? selectedSeasonIndex + 1;
            const episodeKey = `${podcast.id}-S${seasonNumber}-E${episodeNumber}`;

            const track = {
              id: episodeKey,
              title: `${podcast.title} - Episode ${episodeNumber} ${ep.title}`,
              src: ep.file,  
              meta: { showTitle: podcast.title, season: seasonNumber, episode: episodeNumber, cover: season.image },
            };

            return (
              <div key={episodeKey} className={styles.episodeCard}>
                <img className={styles.episodeCover} src={season.image} alt="" />
                <div className={styles.episodeInfo}>
                  <p className={styles.episodeTitle}>
                    Episode {episodeNumber}: {ep.title}
                  </p>
                  <p className={styles.episodeDesc}>{ep.description}</p>
                </div>

                <div className={styles.episodeActions}>
                  <PlayButton track={track} small />
                  <FavoriteButton
                    episode={{
                      id: episodeKey,
                      title: ep.title,
                      showId: podcast.id,
                      showTitle: podcast.title,
                      season: seasonNumber,
                      episode: episodeNumber,
                    }}
                    small
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
      

     
  );
}
import React from "react";
import styles from "./Recommended"


export default function CarouselCard({ show, onClick }) {
    return(
        <article
            className={styles.card}
            role="button"
            tabIndex={0}
            onClick={onClick}
            onKeyDown={(e) => e.key === "Enter" && onClick()}
        >
            <div className={styles.cardImage}>
                <img src={show.image} alt={show.title} loading="lazy" className={styles.image} />
            </div>
            <h4 className={styles.cardTitle}>{show.title}</h4>
            <div classname={styles.cardMeta}>
                {show.genres?.map((g) => (
                    <span key={g} className={styles.genreTag}>{g}</span>
                ))}
            </div>
            </article>
    );
}
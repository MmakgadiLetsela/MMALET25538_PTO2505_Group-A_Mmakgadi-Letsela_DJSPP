import React from "react";
import styles from "./Carousel.module.css"


export default function CarouselCard({ show, onClick, recomputeLayout }) {
    return(
        <article
            className={styles.card}
            role="button"
            tabIndex={0}
            onClick={onClick}
            onKeyDown={(e) => e.key === "Enter" && onClick()}
        >
            <div className={styles.cardImage}>
                <img 
                src={show.image} 
                alt={show.title} 
                className={styles.image} 
                loading="lazy"
                onLoad={() => recomputeLayout && recomputeLayout()}
                />
            </div>
            <h4 className={styles.cardTitle}>{show.title}</h4>
            <div className={styles.cardMeta}>
                {show.genres?.map((g) => (
                    <span key={g} className={styles.genreTag}>{g}</span>
                ))}
            </div>
            </article>
    );
}
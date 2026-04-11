/**
 * @function CarouselCard Carousel preview card
 * 
 * Renders a lightweight preview card for a podcast inside the carousel.
 * It shows the image, title and genres.
 * 
 * Props:
 * @param {Object} props.show - Lightweight show preview object.  
 * @param {string} props.show.id - Unique id used for navigation to the detail page.
 * @param {string} props.show.title - Title to display.
 * @param {string} props.show.image - Cover image URL.
 * @param {Array<number>} props.show.genres - Numeric genre ids.
 * @param {Function} props.onClick - Click handler (navigates to detailed page).
 * 
 */



import React from "react";
import styles from "./Carousel.module.css"
import GenreTags from "../../components/UI/GenreTags";


export default function CarouselCard({ show, onClick, recomputeLayout }) {
    return(
        <article
            className={styles.card}
            role="button"
            tabIndex={0}
            onClick={onClick}
            onKeyDown={(e) => e.key === "Enter" && onClick()}
            aria-label={`Open ${show.title} details`}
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
                <GenreTags genres={show.genres} maxTags={2} />
            </div>
            </article>
    );
}
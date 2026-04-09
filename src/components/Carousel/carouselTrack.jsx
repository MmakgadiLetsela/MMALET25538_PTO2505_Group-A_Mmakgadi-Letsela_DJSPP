import React from "react";
import CarouselCard from "./CarouselCard.jsx";
import styles from "./Carousel.module.css";


export default function CarouselTrack({ extended, trackRef, onCardClick, recomputeLayout }) {
    return (
        <div className={styles.trackWrap}>
            <div className={styles.track} ref={trackRef} style={{ gap: 12 }} role="list" aria-live="polite">
                {extended.map((show, idx) => (
                    <CarouselCard 
                    key={`${show.id}-${idx}`} 
                    show={show} 
                    onClick={() => onCardClick(show)} 
                    recomputeLayout={recomputeLayout}
                    />
                ))}
            </div>
        </div>
    );
}
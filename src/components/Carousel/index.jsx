import React from "react";
import { useNavigate } from "react-router-dom";
import useCarousel from "./useCarousel.js";
import CarouselTrack from "./CarouselTrack.jsx"
import Controls from "./Controls.jsx";
import styles from "./Carousel.module.css";


export default function RecommendedCarousel({ visibleCount = 4 }) {
    const navigate = useNavigate();
    const {
        items,
        extended,
        trackRef,
        goPrev,
        goNext,
    } = useCarousel({ visibleCount });

    if(!items.length) return null;

    function onCardClick(show) {
        navigate(`/show/:id`)
    }

    return(
        <section className={styles.container} aria-label="Recommended shows" tabIndex={0}>
            <div className={styles.header}>
                <h3 className={styles.title}>Recommended</h3>
                <Controls onPrev={goPrev} onNext={goNext} />
            </div>
            <div className={styles.viewport}>
                <CarouselTrack extended={extended} trackRef={trackRef} onCardClick={onCardClick} />
            </div>
        </section>
    )
}
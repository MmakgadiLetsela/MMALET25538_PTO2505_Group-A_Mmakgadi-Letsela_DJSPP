/**
 * @function CarouselTrack Rail component
 * 
 * Renders the rail that contains all the carousel cards. It is a horizontal flex container 
 * and receives a ref from the hook so transforms can be applied directly.
 * 
 * Props: 
 * @param {Array<Object>} props.extended - the extended items array.
 * @param {React.RefObject<HTMLElement} props.trackRef - Ref forwarded to the track element.
 * @param {Function} props.onCardClick - Handler invoked when a card is clicked.
 * @param {Function} props.recomputeLayout - Passed on cards to call on image load.
 */


import React from "react";
import CarouselCard from "./CarouselCard.jsx";
import styles from "./Carousel.module.css";


export default function CarouselTrack({ extended, trackRef, onCardClick, recomputeLayout }) {
    return (
        <div className={styles.trackWrap}>
            <div className={styles.track} ref={trackRef} style={{ gap: 24 }} role="list" aria-live="polite">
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
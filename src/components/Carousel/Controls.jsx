/**
 * @function Controls 
 * 
 * Simple presentational component that renders previous/next buttons for the carousel
 * 
 * Props: 
 * @param {Function} props.onPrev - Called when the previous button is clicked.
 * @param {Function} props.onNext - Called when the next button is clicked.
 * 
 */


import React from "react";
import styles from "./Carousel.module.css";


export default function Controls({ onPrev, onNext }) {
    return (
        <div className={styles.controls}>
            <button className={styles.btn} aria-label="Previous" onClick={onPrev}>◀</button>
            <button className={styles.btn} aria-label="Next" onClick={onNext}>▶</button>
        </div>
    );
}
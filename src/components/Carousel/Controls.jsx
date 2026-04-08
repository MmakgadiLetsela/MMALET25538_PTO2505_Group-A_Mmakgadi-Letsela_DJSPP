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
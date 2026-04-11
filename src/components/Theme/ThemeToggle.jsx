/**
 * @function ThemeToggle
 * 
 * Accessible button that toggles the application theme between light and dark.
 * The icon reflect the current theme.
 * 
 * - Reads 'theme' and 'toggleTheme from ThemeContext.
 * - Uses aria-pressed and aria-label for accessibility.
 * - Renders an inline SVG icon that updates when the theme changes.
 * 
 * @returns {JSX.Element} A button element that toggles theme on click.
 */


import React, { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext.jsx";
import styles from "./ThemeToggle.module.css";


export default function ThemeToggle() {
    const { theme, toggleTheme } = useContext(ThemeContext);
    const isDark = theme === "dark";

    return (
        <button
        className={styles.toggle}
        onClick={toggleTheme}
        aria-pressed={isDark}
        aria-label={isDark ? "Dark mode active. Switch to light mode" : "Light mode active. Switch to dark mode"}
        title={isDark ? "Dark mode" : "Light mode"}
        >
            {isDark ? (
                <svg width="30" height="30" viewBox="0 0 24 24" fill="black" aria-hidden>
                    <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
            ) : (
                <svg width="30" height="30" viewBox="0 0 24 24" fill="orange" aria-hidden>
                    <path d="M12 4V2M12 22v-2M4 12H2M22 12h-2M5 5L3.5 3.5M20.5 20.5 19 19M5 19l-1.5 1.5M20.5 3.5 19 5" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" strokeLinejoin="round"/>
                    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
                </svg>
            )
            }
        </button>
    )
}
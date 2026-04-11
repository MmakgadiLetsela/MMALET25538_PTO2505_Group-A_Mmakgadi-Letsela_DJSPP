/**
 * @function ThemeContext
 * React context that exposes the current theme and theme controls to the app.
 * 
 * @typedef {"light"|"dark"} theme
 * @typedef {Object} ThemeContextValue
 * @property {theme} theme - Current theme string.
 * @property {(theme: theme) => void} setTheme - Setter to explicitly set the theme.
 * @property {() => void} toggleTheme - Toggle between "light" and "dark".
 * 
 */


import React, { createContext, useCallback, useEffect, useMemo, useState } from "react";

export const ThemeContext = createContext({
    theme: "light",
    setTheme: () => {},
    toggleTheme: () => {},
});


/**
 * Provides theme state and persistance for the application.
 * Persists the user's prefernece to localStorage and applies a `.dark` class
 * to the document root to switch CSS variables globally.
 * 
 * @param {Object} Props
 * @param {React.ReactNode} props.children - React children to render inside the provider.
 * @param {string} [props.storageKey="app_theme"] - localStorage key used to persist theme.
 * 
 * @returns {JSX.Element} ThemeContext.Provider wrapping children.
 * 
 */

export function ThemeProvider({ children, storageKey = "app_theme" }) {
    const [theme, setTheme] = useState(() => {
        try{
            const saved = localStorage.getItem(storageKey);
            if (saved === "light" || saved === "dark") return saved;
        } catch (e) {(e)}
        if (typeof window !== "undefined" && window.matchMedia) {
            return window.matchMedia("(prefers-color scheme: dark)").matches ? "dark" : "light";
        }
        return "light";
    });

    useEffect(() => {
        const root = document.documentElement;
        if (theme === "dark") root.classList.add("dark");
        else root.classList.remove("dark");

        try{
            localStorage.setItem(storageKey, theme);
        } catch (e) {(e)}
    }, [theme, storageKey]);

    const toggleTheme = useCallback(() => {
        setTheme((t) => (t === "dark" ? "light" : "dark"));
    }, []);

    const value = useMemo(() => ({ theme, setTheme, toggleTheme }), [theme, toggleTheme]);

    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
import React, { createContext, useCallback, useEffect, useMemo, useState } from "react";

export const ThemeContext = createContext({
    theme: "light",
    setTheme: () => {},
    toggleTheme: () => {},
});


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
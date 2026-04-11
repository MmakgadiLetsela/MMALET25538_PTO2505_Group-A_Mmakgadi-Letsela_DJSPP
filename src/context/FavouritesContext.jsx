import React, { createContext, useCallback, useEffect, useMemo, useState } from "react";


export const FavoritesContext = createContext({
    favorites: [],
    isFavorited: () => false,
    addFavorite: () => {},
    removeFavorite: () => {},
    clearFavorites: () => {},
});

const FAVORITES_KEY = "app_favorites_v1";

export function FavoritesProvider({ children }) {
    const [favorites, setFavorites] = useState(() => {
        try {
            const raw = localStorage.getItem(FAVORITES_KEY);
            if (!raw) return [];
            const parsed = JSON.parse(raw);
            return Array.isArray(parsed) ? parsed : [];
        } catch {
            return [];
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
        } catch {} 
    }, [favorites]);

    useEffect(() => {
        function onStorage(e) {
            if (e.key === FAVORITES_KEY) {
                try {
                    const parsed = JSON.parse(e.newValue || "[]");
                    setFavorites(Array.isArray(parsed) ? parsed : []);
                } catch {
                    setFavorites([]);
                }
            }
        }

        window.addEventListener("storage", onStorage);
        return () => window.removeEventListener("storage", onStorage);
    }, []);

    const isFavorited = useCallback(
        (episodeId) => favorites.some((f) => f.episodeId === episodeId),
        [favorites]
    );

    const addFavorite = useCallback((entry) => {
        setFavorites((prev) => {
            if (prev.some((f) => f.episodeId === entry.episodeId)) return prev;
            const newEntry = { ...entry, addedAt: new Date().toISOString() };
            return [newEntry, ...prev];
        });
    }, []);

    const removeFavorite = useCallback((episodeId) => {
        setFavorites((prev) => prev.filter((f) => f.episodeId !== episodeId));
    }, []);

    const clearFavorites = useCallback(() => setFavorites([]), []);

    const value = useMemo(
        () => ({ favorites, isFavorited, addFavorite, removeFavorite, clearFavorites }),
        [favorites, isFavorited, addFavorite, removeFavorite, clearFavorites]
    );

    return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}
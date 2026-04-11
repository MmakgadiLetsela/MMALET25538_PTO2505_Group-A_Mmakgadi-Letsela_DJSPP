/**
 * @function useCarousel Hook for recommended shows carousel
 * Provides carousel state and DOM refs for a horizontal, looping carousel above the podcast grid.
 * The hook takes 12 random preview cards from PodcastContext (persisted to localStorage)
 * and uses that list until localStorage is cleared or the tab is closed.
 * 
 * @param {Object} [options] - Hook options.
 * @param {number} [option.visibleCount=4] - How many cards are visible at once.
 * @param {number} [options.snapshotSize=12] - How many random preview items to snapshot for the carousel.
 * 
 */


import { useEffect, useRef, useState, useCallback, useContext }  from "react";
import { PodcastContext } from "../../context/PodcastContext.jsx";

const STORAGE_KEY = "recommendedCarouselSnapshot_v1";

function pickRandom(items, count) {
    const arr = items.slice();
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr.slice(0, count);
}

export default function useCarousel ({ visibleCount = 4, snapshotSize = 12 } = {}) {
    const { allPodcasts = [] }  = useContext(PodcastContext) || {}; 
    const source = allPodcasts;

    const [itemsSnapshot, setItemsSnapshot] = useState(null);

  useEffect(() => {
    if (itemsSnapshot) return;

    try {
        const raw = sessionStorage.getItem(STORAGE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed) && parsed.length > 0) {
                setItemsSnapshot(parsed);
                return;
            }
        }
    } catch (error) {
            error
    }

    if (source && source.length > 0) {
        const preview = pickRandom(source, Math.min(snapshotSize, source.length)).map(
            ({ id, title, image, genres }) => ({ id, title, image, genres})
        );
        setItemsSnapshot(preview);
        try {
            sessionStorage.setItem(STORAGE_KEY, JSON.stringify(preview));
        } catch (error) {
                error
        }
    }
  }, [source, itemsSnapshot, snapshotSize]);

    const items = itemsSnapshot || [];

    const [index, setIndex] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);
    const trackRef = useRef(null);
    const measuredCardWidthRef = useRef(0);
    const resizeObserverRef = useRef(null);
    const transitionTimerRef = useRef(null);

    const extended = items.length
    ? [...items.slice(-visibleCount), ...items, ...items.slice(0, visibleCount)]
    :[];
    const startOffset = visibleCount;

    const applyTransform = useCallback(
        (cardWidth) => {
            if (!trackRef.current) return () => {};
            const gap = 24;
            const offset = (startOffset + index) * (cardWidth + gap) *-1;

            setIsAnimating(true);
            trackRef.current.style.transition = "transform 400ms ease";
            trackRef.current.style.transform = `translateX(${offset}px)`;

            if (transitionTimerRef.current) {
                clearTimeout(transitionTimerRef.current);
                transitionTimerRef.current = null;
            }

            transitionTimerRef.current = setTimeout(() => {
                setIsAnimating(false);
                if (index >= items.length) {
                    setIndex(0);
                    if (trackRef.current) {
                        trackRef.current.style.transition = "none";
                        const resetOffset = (startOffset + 0) * (cardWidth + gap) *-1;
                        trackRef.current.style.transform = `translateX(${resetOffset}px)`;
                    }
                } else if (index < 0) {
                    const last = items.length - 1;
                    setIndex(last);
                    if(trackRef.current) {
                        trackRef.current.style.transition = "none";
                        const resetOffset = (startOffset + last) * (cardWidth + gap) *-1;
                        trackRef.current.style.transform = `translateX(${resetOffset}px)`;
                    }
                }
            }, 420);

            return () => {
                if (transitionTimerRef.current) {
                    clearTimeout(transitionTimerRef.current);
                    transitionTimerRef.current = null;
                }
            };
        }, [index, items.length, startOffset]
    );

    useEffect(() => {
        if (!trackRef.current || !extended.length) return;
        const card = trackRef.current.querySelector("article");
        if(!card) return;

        let cardWidth = measuredCardWidthRef.current || card.clientWidth || 0;

        if (cardWidth === 0) {
            const raf = requestAnimationFrame (() => {
                const w = card.clientWidth || 0;
                if (w > 0) {
                    measuredCardWidthRef.current = w;
                    applyTransform(w);
                }
            });
            return () => cancelAnimationFrame(raf);
        }
        applyTransform(cardWidth);
    }, [index, extended.length,applyTransform]);


    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;
        const card = track.querySelector("article");
        if (!card) return;

        measuredCardWidthRef.current = card.clientWidth || measuredCardWidthRef.current;

        resizeObserverRef.current = new ResizeObserver(() => {
            const w = card.clientWidth || 0;
            if (w > 0 && w !== measuredCardWidthRef.current) {
                measuredCardWidthRef.current = w;
                const gap = 24;
                const offset = (startOffset + index) * (w + gap) *-1;
                if (trackRef.current) {
                    trackRef.current.style.transition = "none";
                    trackRef.current.style.transform = `translateX(${offset}px)`;   
                }
            }
        });
        resizeObserverRef.current.observe(card);

        return () => {
            resizeObserverRef.current?.disconnect();
            resizeObserverRef.current = null;
        };
    }, [extended.length, index, startOffset]);



    function goPrev() {
        if (isAnimating) return;
        setIndex((i) => i - 1);
    }
    function goNext() {
        if (isAnimating) return;
        setIndex((i) => i + 1);
    }
   

    const recomputeLayout = useCallback(() => {
        const track = trackRef.current;
        if (!track) return;
        const card = track.querySelector("article");
        if (!card) return;
        const w = card.clientWidth || 0;
        if (w > 0) {
            measuredCardWidthRef.current = w;
            const gap = 24;
            const offset = (startOffset + index) * (w + gap) *-1;
            track.style.transition = "none";
            track.style.transform = `translateX(${offset}px)`;
        }
    }, [index, startOffset]);
   

   
   return{
        items,
        extended,
        index,
        setIndex,
        trackRef,
        isAnimating,
        goPrev,
        goNext,
        recomputeLayout,
        _snapshotReady: Boolean(itemsSnapshot && itemsSnapshot.length),
    };
}
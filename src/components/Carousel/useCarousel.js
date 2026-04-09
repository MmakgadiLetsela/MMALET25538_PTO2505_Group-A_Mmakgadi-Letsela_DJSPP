import { useEffect, useRef, useState, useCallback }  from "react";
import { recommendedShows } from "./carouselData.js";


export default function useCarousel ({ visibleCount = 4 }) {
    const [items] = useState(recommendedShows.slice(0, 10));
    const [index, setIndex] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);
    const trackRef = useRef(null);
    const measuredCardWidthRef = useRef(0);
    const resizeObserverRef = useRef(null);

    const extended = items.length
        ? [...items.slice(-visibleCount), ...items, ...items.slice(0, visibleCount)]
        : [];
    const startOffset = visibleCount;

    const applyTransform = useCallback((cardWidth) => {
        if(!trackRef.current) return;
        const gap = 12;
        const offset = (startOffset + index) * (cardWidth + gap) * -1;

        setIsAnimating(true);
        trackRef.current.style.transition = "transform 400ms ease";
        trackRef.current.style.transform = `translateX(${offset}px)`;

        const t = setTimeout(() =>{
            setIsAnimating(false);
            if (index >= items.length) {
                setIndex(0);
                trackRef.current.style.transition = "none";
                const resetOffset = (startOffset + 0) * (cardWidth + gap) *-1;
                trackRef.current.style.transform = `translateX(${resetOffset}px)`;
            }

            else if (index < 0) {
                const last = items.length - 1;
                setIndex(last);
                trackRef.current.style.transition = "none";
                const resetOffset = (startOffset + last) * (cardWidth + gap) * -1;
                trackRef.current.style.transform = `translateX(${resetOffset}px)`;
            }
        }, 420);
        return () => clearTimeout(t);
     }, [index, items.length, startOffset]);


    useEffect(() => {
        if(!trackRef.current || !extended.length) return;
        const card = trackRef.current.querySelector("article");
        if (!card) return;
        let cardWidth = measuredCardWidthRef.current || card.ClientWidth || 0;

       if (cardWidth === 0) {
            const raf = requestAnimationFrame(() => {
                const w = card.clientWidth || 0;
                if (w > 0) {
                    measuredCardWidthRef.current = w;
                    applyTransform(w);
                }
            });
            return () => cancelAnimationFrame(raf);
       }

       applyTransform(cardWidth);
    },   [index, extended.length, applyTransform]);


    useEffect(() => {
        const track = trackRef.current;
        if(!track) return;
        const card = track.querySelector("article");
        if (!card) return;

        measuredCardWidthRef.current = card.clientWidth || measuredCardWidthRef.current;

        resizeObserverRef.current = new ResizeObserver(() =>{
            const w = card.clientWidth || 0;
            if(w > 0 && w !== measuredCardWidthRef.current) {
                measuredCardWidthRef.current = w;

                const gap = 12;
                const offset = (startOffset + index) * (w + gap) *-1;
                if(trackRef.current) {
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
        setIndex((i) => i + 1 );
    }
    
    const recomputeLayout = useCallback(() => {
        const track = trackRef.current;
        if (!track) return;
        const card = track.querySelector("article");
        if (!card) return;
        const w = card.clientWidth || 0;
        if (w > 0) {
            measuredCardWidthRef.current = w;
            const gap = 12;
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
        recomputeLayout
    };
}
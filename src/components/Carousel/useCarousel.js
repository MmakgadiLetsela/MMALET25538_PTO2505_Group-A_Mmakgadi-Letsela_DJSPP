import { useEffect, useRef, useState }  from "react";
import { recommendedShows } from "./carouselData.js";


export default function useCarousel ({ visibleCount }) {
    const [items] = useState(recommendedShows);
    const [index, setIndex] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);
    const trackRef = useRef(null);

    const extended = [...items.slice(-visibleCount), ...items, ...items.slice(0,visibleCount)];
    const startOffset = visibleCount;

    useEffect(() => {
        if(!trackRef.current || !extended.length) return;
        const card = trackRef.current.querySelector("article");
        const cardWidth = card?.clientWidth || 0;
        const gap = 12;
        const offset = (startOffset + index) * (cardWidth + gap) *-1;
        
        setIsAnimating(true);
        trackRef.current.style.transition = "transform 400ms ease";
        trackRef.current.style.transform = `translateX(${offset}px)`;
        const t = setTimeout(() =>{
            setIsAnimating(false);
            if(index >= items.length) {
                setIndex(0);
                trackRef.current.style.transition = "none";
                const resetOffset = (startOffset + 0) * (cardWidth + gap) *-1;
                trackRef.current.style.transform = `translateX(${resetOffset}px)`;    
            }
            else if (index < 0) {
                const last = items.length - 1;
                setIndex(last);
                trackRef.current.style.transition = "none";
                const resetOffset = (startOffset + last) * (cardWidth + gap) *-1;
                trackRef.current.style.transform = `translateX(${resetOffset}px)`;
            }
        }, 420);
        return () => clearTimeout(t);

    }, [index, extended.length, items.length, startOffset]); 

    function goPrev() {
        if (isAnimating) return;
        setIndex((i) => i - 1);
    }
    function goNext() {
        if (isAnimating) return;
        setIndex((i) => i + 1 );
    }

    return{
        items,
        extended,
        index,
        setIndex,
        trackRef,
        isAnimating,
        goPrev,
        goNext,
    };
}
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Marquee() {
    const marqueeRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.to(".marquee-content", {
                xPercent: -50,
                repeat: -1,
                duration: 10,
                ease: "linear",
            });
        }, marqueeRef);

        return () => ctx.revert();
    }, []);

    return (
        <div
            ref={marqueeRef}
            className="relative w-full overflow-hidden bg-firvt-neon py-4 border-y border-firvt-black"
        >
            <div className="marquee-content flex whitespace-nowrap">
                {Array(10)
                    .fill("NEW DROPS AVAILABLE NOW • FREE SHIPPING WORLDWIDE • ")
                    .map((text, i) => (
                        <span
                            key={i}
                            className="text-2xl md:text-4xl font-bold uppercase text-firvt-white px-4"
                        >
                            {text}
                        </span>
                    ))}
            </div>
        </div>
    );
}

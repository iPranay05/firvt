"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Draggable } from "gsap/Draggable";

gsap.registerPlugin(ScrollTrigger, Draggable);

const newArrivals = [
    {
        id: 1,
        name: "Acid Wash Tee",
        image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=800&auto=format&fit=crop",
    },
    {
        id: 2,
        name: "Cyber Cargo",
        image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=800&auto=format&fit=crop",
    },
    {
        id: 3,
        name: "Urban Puffer",
        image: "https://images.unsplash.com/photo-1512353087810-25dfcd100962?q=80&w=800&auto=format&fit=crop",
    },
    {
        id: 4,
        name: "Tech Vest",
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop",
    },
];

export default function NewArrivals() {
    const containerRef = useRef(null);
    const sliderRef = useRef(null);
    const progressRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Horizontal Scroll Trigger
            const sections = gsap.utils.toArray(".new-arrival-card");

            gsap.to(sections, {
                xPercent: -100 * (sections.length - 1),
                ease: "none",
                scrollTrigger: {
                    trigger: containerRef.current,
                    pin: true,
                    scrub: 1,
                    snap: 1 / (sections.length - 1),
                    end: () => "+=" + (sliderRef.current as any).offsetWidth,
                },
            });

            // Progress Bar Animation
            gsap.to(progressRef.current, {
                width: "100%",
                ease: "none",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: () => "+=" + (sliderRef.current as any).offsetWidth,
                    scrub: 1,
                },
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="h-screen bg-firvt-white text-firvt-black overflow-hidden flex flex-col justify-center">
            <div className="px-10 mb-8">
                <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter">
                    New Arrivals
                </h2>
                <p className="text-xl font-mono uppercase">Fresh from the lab</p>
            </div>

            <div ref={sliderRef} className="flex gap-10 px-10 w-[400vw]">
                {newArrivals.map((item) => (
                    <div
                        key={item.id}
                        className="new-arrival-card w-[80vw] md:w-[60vw] h-[60vh] relative bg-zinc-200"
                    >
                        <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover transition-all duration-500"
                        />
                        <div className="absolute bottom-0 left-0 p-8 bg-white/90 backdrop-blur-sm">
                            <h3 className="text-4xl font-black uppercase">{item.name}</h3>
                            <button className="mt-4 px-6 py-2 bg-firvt-black text-firvt-neon font-bold uppercase hover:bg-firvt-neon hover:text-firvt-black transition-colors">
                                Shop Now
                            </button>
                        </div>
                    </div>
                ))}
            </div>


            {/* Custom Progress Bar */}
            <div className="absolute bottom-10 left-10 right-10 h-1 bg-firvt-grey/30 rounded-full overflow-hidden">
                <div ref={progressRef} className="h-full bg-firvt-black w-0"></div>
            </div>
        </section >
    );
}

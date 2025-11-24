"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
    const [loading, setLoading] = useState(true);
    const heroRef = useRef(null);
    const loaderRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                onComplete: () => setLoading(false),
            });

            // Loader Animation
            tl.to(".loader-bar", {
                width: "100%",
                duration: 1.5,
                ease: "power2.inOut",
            })
                .to(loaderRef.current, {
                    yPercent: -100,
                    duration: 0.8,
                    ease: "power4.inOut",
                })
                .from(".hero-img-container", {
                    scale: 0.8,
                    opacity: 0,
                    duration: 1.5,
                    ease: "power4.out",
                })
                .from(".hero-text", {
                    y: 100,
                    opacity: 0,
                    stagger: 0.1,
                    duration: 1,
                    ease: "power3.out",
                }, "-=1");
        }, heroRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={heroRef} className="relative h-screen w-full overflow-hidden bg-firvt-white flex flex-col justify-center items-center">
            {/* Preloader */}
            <div
                ref={loaderRef}
                className="fixed inset-0 z-50 flex flex-col justify-center items-center bg-firvt-white text-firvt-black"
            >
                <div className="w-64 h-24 mb-8 relative">
                    <img src="/Firvt_png_logo.webp" alt="FIRVT" className="w-full h-full object-contain" />
                </div>
                <div className="w-64 h-2 bg-firvt-black/20 overflow-hidden">
                    <div className="loader-bar h-full w-0 bg-firvt-black"></div>
                </div>
            </div>

            {/* Background Elements */}
            <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 opacity-10 pointer-events-none">
                {[...Array(36)].map((_, i) => (
                    <div key={i} className="border border-firvt-black/20"></div>
                ))}
            </div>

            {/* Main Content */}
            <div className="relative z-10 w-full max-w-7xl px-6 md:px-10 h-full flex flex-col justify-center pt-24">

                {/* Top Text */}
                <div className="flex justify-between items-start w-full mb-4 md:mb-0">
                    <span className="hero-text font-mono text-sm md:text-base uppercase tracking-widest text-firvt-black">Est. 2024</span>
                    <span className="hero-text font-mono text-sm md:text-base uppercase tracking-widest text-firvt-black text-right">Jaipur, India</span>
                </div>

                {/* Center Visual */}
                <div className="flex flex-col md:flex-row items-center justify-center relative">
                    {/* Large Typography Left */}
                    <h1 className="hero-text text-[12vw] md:text-[10vw] leading-none font-black text-firvt-black tracking-tighter mix-blend-difference z-20 md:-mr-20">
                        STREET
                    </h1>

                    {/* Central Image */}
                    <div className="hero-img-container w-[80vw] md:w-[30vw] h-[50vh] md:h-[70vh] relative z-10 overflow-hidden shadow-2xl">
                        <img
                            src="https://images.pexels.com/photos/19218015/pexels-photo-19218015.jpeg"
                            alt="Streetwear Model"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-firvt-black/10 mix-blend-multiply"></div>
                    </div>

                    {/* Large Typography Right */}
                    <h1 className="hero-text text-[12vw] md:text-[10vw] leading-none font-black text-firvt-black tracking-tighter mix-blend-difference z-20 md:-ml-20">
                        WEAR
                    </h1>
                </div>

                {/* Bottom Text */}
                <div className="flex justify-between items-end w-full mt-8">
                    <div className="hero-text flex flex-col">
                        <span className="font-bold uppercase text-xl md:text-2xl">Collection 01</span>
                        <span className="font-mono text-sm text-zinc-500">Spring / Summer</span>
                    </div>
                    <div className="hero-text w-32 md:w-48">
                        <img src="/Firvt_png_logo.webp" alt="FIRVT" className="w-full h-auto object-contain" />
                    </div>
                </div>

            </div>
        </section>
    );
}

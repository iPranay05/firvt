"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import gsap from "gsap";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        if (isMenuOpen) {
            gsap.to(".menu-overlay", {
                y: 0,
                duration: 0.8,
                ease: "power4.inOut",
            });
            gsap.from(".menu-item", {
                y: 100,
                opacity: 0,
                stagger: 0.1,
                duration: 0.8,
                delay: 0.3,
                ease: "power3.out",
            });
        } else {
            gsap.to(".menu-overlay", {
                y: "-100%",
                duration: 0.8,
                ease: "power4.inOut",
            });
        }
    }, [isMenuOpen]);

    return (
        <>
            <nav
                className={`fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 md:px-10 py-6 transition-all duration-300 ${isScrolled ? "bg-firvt-white/80 backdrop-blur-md py-4 shadow-sm" : ""
                    }`}
            >
                <Link href="/" className="relative w-32 h-12">
                    <img
                        src="/Firvt_png_logo.webp"
                        alt="FIRVT"
                        className="w-full h-full object-contain"
                    />
                </Link>

                <div className="flex items-center gap-8">
                    <button className="text-sm font-mono uppercase text-firvt-black hover:text-firvt-neon transition-colors">
                        Cart (0)
                    </button>
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="text-sm font-mono uppercase text-firvt-black hover:text-firvt-neon transition-colors z-50 relative"
                    >
                        {isMenuOpen ? "Close" : "Menu"}
                    </button>
                </div>
            </nav>

            {/* Full Screen Menu Overlay */}
            <div className="menu-overlay fixed inset-0 bg-firvt-neon z-40 transform -translate-y-full flex flex-col justify-center items-center">
                <div className="flex flex-col items-center gap-8">
                    {["Shop", "New Arrivals", "Collections", "About", "Contact"].map((item) => (
                        <Link
                            key={item}
                            href={`#${item.toLowerCase().replace(" ", "-")}`}
                            onClick={() => setIsMenuOpen(false)}
                            className="menu-item text-6xl md:text-8xl font-black text-firvt-white uppercase hover:text-firvt-black transition-colors tracking-tighter"
                        >
                            {item}
                        </Link>
                    ))}
                </div>
            </div>
        </>
    );
}

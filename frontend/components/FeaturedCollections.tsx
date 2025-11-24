"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const collections = [
    {
        id: 1,
        title: "Urban Decay",
        image: "https://www.countrymade.in/cdn/shop/files/Artboard3_906260fc-983f-45ca-988d-cee00e0c3a50_800x.png?v=1724221951",
    },
    {
        id: 2,
        title: "City Lights",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTA9URw2Ev0NtDy_5pHXRjSLTxh5rv6NpnZnpk_7qYz4NR7WaZyB0IdS_fJ-O1KvjV6d88&usqp=CAU",
    },
    {
        id: 3,
        title: "Minimalist",
        image: "https://i.etsystatic.com/38809843/r/il/a94f10/5877941644/il_fullxfull.5877941644_rpi2.jpg",
        color: "bg-zinc-100",
    },
];

export default function FeaturedCollections() {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const cards = gsap.utils.toArray(".collection-card");

            cards.forEach((card: any, i) => {
                ScrollTrigger.create({
                    trigger: card,
                    start: "top top",
                    pin: true,
                    pinSpacing: false,
                });
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="bg-firvt-white py-20">
            <div className="px-6 md:px-10 mb-20">
                <h2 className="text-5xl md:text-7xl font-black text-firvt-black uppercase tracking-tighter leading-none">
                    Collections <br />
                    <span className="text-firvt-neon">You Can't Miss</span>
                </h2>
            </div>

            <div className="relative">
                {collections.map((collection, i) => (
                    <div
                        key={collection.id}
                        className={`collection-card h-screen sticky top-0 flex flex-col md:flex-row ${collection.color || 'bg-firvt-white'} border-t border-firvt-grey`}
                    >
                        <div className="w-full md:w-1/2 h-1/2 md:h-full relative overflow-hidden">
                            <img
                                src={collection.image}
                                alt={collection.title}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="w-full md:w-1/2 h-1/2 md:h-full flex flex-col justify-center p-10 md:p-20">
                            <span className="text-firvt-neon font-mono text-xl mb-4">0{i + 1}</span>
                            <h3 className="text-6xl md:text-8xl font-black text-firvt-black uppercase mb-8">
                                {collection.title}
                            </h3>
                            <p className="text-zinc-600 max-w-md mb-10 font-mono">
                                Explore the latest drop inspired by the gritty urban landscape and neon-lit streets.
                            </p>
                            <button className="self-start px-8 py-4 border border-firvt-black text-firvt-black uppercase font-bold hover:bg-firvt-black hover:text-firvt-white transition-colors">
                                View Collection
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

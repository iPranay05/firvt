"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface Product {
    id: string;
    name: string;
    price: number;
    category: string;
    image: string;
    description: string;
}

export default function ProductList() {
    const [products, setProducts] = useState<Product[]>([]);
    const containerRef = useRef(null);

    useEffect(() => {
        async function fetchProducts() {
            try {
                const res = await fetch("http://localhost:3001/products");
                const data = await res.json();
                setProducts(data);
            } catch (error) {
                console.error("Failed to fetch products", error);
            }
        }
        fetchProducts();
    }, []);

    useEffect(() => {
        if (products.length > 0) {
            const ctx = gsap.context(() => {
                gsap.from(".product-card", {
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 80%",
                    },
                    y: 50,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: "power2.out",
                });
            }, containerRef);

            return () => ctx.revert();
        }
    }, [products]);

    return (
        <section ref={containerRef} className="py-20 px-6 md:px-10 bg-firvt-white text-firvt-black">
            <h2 className="text-4xl md:text-6xl font-black uppercase mb-12 tracking-tighter">
                Latest Drops
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                {products.map((product) => (
                    <div key={product.id} className="product-card group relative border-r border-b border-firvt-grey bg-white hover:bg-firvt-grey/20 transition-colors duration-300">
                        <div className="relative aspect-[3/4] overflow-hidden">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                            />
                            <div className="absolute inset-0 bg-firvt-neon/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-multiply"></div>
                            
                            <button className="absolute bottom-4 right-4 bg-firvt-white text-firvt-black px-4 py-2 font-bold uppercase text-sm opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-firvt-black hover:text-firvt-white">
                                Quick View
                            </button>
                        </div>
                        
                        <div className="p-4 border-t border-firvt-grey">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="font-bold uppercase text-lg leading-tight">{product.name}</h3>
                                <span className="font-mono text-sm">₹{product.price}</span>
                            </div>
                            <p className="text-xs font-mono text-zinc-500 uppercase">{product.category}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

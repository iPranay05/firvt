export default function Footer() {
    return (
        <footer className="bg-firvt-black py-20 px-6 md:px-10">
            {/* The "Label" Container */}
            <div className="bg-firvt-white max-w-5xl mx-auto p-8 md:p-12 relative shadow-2xl transform rotate-1 hover:rotate-0 transition-transform duration-500">

                {/* Stitching Effect */}
                <div className="absolute inset-2 border-2 border-dashed border-firvt-black/20 pointer-events-none"></div>

                {/* Label Header */}
                <div className="flex justify-between items-start mb-12 border-b-2 border-firvt-black pb-8">
                    <div className="w-32 md:w-48">
                        <img src="/Firvt_png_logo.webp" alt="FIRVT" className="w-full h-auto object-contain" />
                    </div>
                    <div className="text-right font-mono text-xs md:text-sm uppercase tracking-widest">
                        <p>Est. 2024</p>
                        <p>Jaipur, IN</p>
                        <p>Lot No. 001</p>
                    </div>
                </div>

                {/* Label Content Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">

                    {/* Composition (Links) */}
                    <div>
                        <h4 className="font-black uppercase text-xl mb-4">Composition</h4>
                        <ul className="font-mono text-sm uppercase space-y-2">
                            <li className="flex justify-between border-b border-firvt-black/10 pb-1">
                                <a href="#" className="hover:bg-firvt-black hover:text-firvt-white px-1 transition-colors">Shop All</a>
                                <span>100%</span>
                            </li>
                            <li className="flex justify-between border-b border-firvt-black/10 pb-1">
                                <a href="#" className="hover:bg-firvt-black hover:text-firvt-white px-1 transition-colors">New Arrivals</a>
                                <span>100%</span>
                            </li>
                            <li className="flex justify-between border-b border-firvt-black/10 pb-1">
                                <a href="#" className="hover:bg-firvt-black hover:text-firvt-white px-1 transition-colors">Collections</a>
                                <span>100%</span>
                            </li>
                            <li className="flex justify-between border-b border-firvt-black/10 pb-1">
                                <a href="#" className="hover:bg-firvt-black hover:text-firvt-white px-1 transition-colors">About</a>
                                <span>100%</span>
                            </li>
                        </ul>
                    </div>

                    {/* Care Instructions (Newsletter) */}
                    <div>
                        <h4 className="font-black uppercase text-xl mb-4">Care Instructions</h4>
                        <p className="font-mono text-xs mb-4">
                            Machine wash cold. Do not bleach. Subscribe for updates on new drops and exclusive events.
                        </p>
                        <div className="flex border-2 border-firvt-black p-1">
                            <input
                                type="email"
                                placeholder="EMAIL ADDRESS"
                                className="w-full bg-transparent font-mono text-sm px-2 focus:outline-none placeholder:text-firvt-black/50"
                            />
                            <button className="bg-firvt-black text-firvt-white px-4 py-1 font-bold uppercase text-xs hover:opacity-80 transition-opacity">
                                Join
                            </button>
                        </div>
                    </div>
                </div>

                {/* Label Footer (Barcode & Socials) */}
                <div className="flex flex-col md:flex-row justify-between items-end pt-8 border-t-2 border-firvt-black">

                    {/* Simulated Barcode */}
                    <div className="flex flex-col gap-1 mb-6 md:mb-0">
                        <div className="flex items-end h-12 gap-[2px]">
                            {[...Array(40)].map((_, i) => (
                                <div
                                    key={i}
                                    className={`w-[2px] bg-firvt-black ${Math.random() > 0.5 ? 'h-full' : 'h-3/4'}`}
                                ></div>
                            ))}
                        </div>
                        <span className="font-mono text-[10px] tracking-[0.5em]">890123456789</span>
                    </div>

                    {/* Social Icons / Text */}
                    <div className="flex gap-6 font-bold uppercase text-sm">
                        <a href="#" className="hover:underline">Instagram</a>
                        <a href="#" className="hover:underline">Twitter</a>
                        <a href="#" className="hover:underline">TikTok</a>
                    </div>
                </div>

            </div>
        </footer>
    );
}

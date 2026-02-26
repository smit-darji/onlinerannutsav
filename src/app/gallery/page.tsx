"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Maximize2, Filter, Image as ImageIcon } from "lucide-react";

const photos = [
    { id: 1, cat: "Desert", url: "/images/hero-rann.png", title: "Midnight Solitude" },
    { id: 2, cat: "Tents", url: "/images/luxury-tent.png", title: "Royal Darbari Tent" },
    { id: 3, cat: "Sightseeing", url: "/images/dholavira-road.png", title: "Road to Heaven" },
    { id: 4, cat: "Desert", url: "https://images.unsplash.com/photo-1502404790914-7c98a7026517?auto=format&fit=crop&q=80&w=800", title: "Golden Salt Flats" },
    { id: 5, cat: "Festival", url: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=80&w=800", title: "Culture & Colors" },
    { id: 6, cat: "Culture", url: "https://images.unsplash.com/photo-1590487988339-4db8867a686b?auto=format&fit=crop&q=80&w=1200", title: "Camel Caravan" },
];

const categories = ["All", "Desert", "Tents", "Sightseeing", "Culture", "Festival"];

const GalleryPage = () => {
    const [filter, setFilter] = useState("All");
    const filtered = filter === "All" ? photos : photos.filter(p => p.cat === filter);

    return (
        <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
            <Navbar />

            {/* Cinematic Header */}
            <section className="relative pt-48 lg:pt-64 pb-32 lg:pb-48 overflow-hidden bg-foreground">
                <div className="absolute inset-x-0 bottom-0 h-48 lg:h-64 bg-gradient-to-t from-background to-transparent z-10" />
                <div className="absolute inset-0 opacity-40 z-0">
                    <img src="/images/hero-rann.png" alt="Background" className="w-full h-full object-cover blur-sm" />
                    <div className="absolute inset-0 bg-foreground/60" />
                </div>

                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
                    className="absolute -top-64 -left-64 opacity-5 pointer-events-none z-20"
                >
                    <ImageIcon size={600} className="text-primary" />
                </motion.div>

                <div className="container mx-auto px-4 relative z-20 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h4 className="text-primary font-black uppercase tracking-[0.4em] text-[10px] mb-6 underline underline-offset-8">Glimpses of Glory</h4>
                        <h1 className="text-5xl md:text-7xl font-black mb-8 text-white leading-none tracking-tight">
                            Visual <br /><span className="text-primary italic">Canvas</span>
                        </h1>
                        <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto font-medium leading-relaxed italic border-x-2 border-primary/20 px-8">
                            Captured moments from the world's most vibrant salt festival. Every frame a story.
                        </p>
                    </motion.div>
                </div>
            </section>

            <section className="py-20 lg:py-24 bg-pattern">
                <div className="container mx-auto px-4 relative">
                    {/* Filter Bar */}
                    <div className="flex flex-col items-center mb-16 lg:mb-24">
                        <div className="flex flex-wrap justify-center gap-4 p-4 lg:p-5 bg-background dark:bg-foreground/30 backdrop-blur-xl rounded-[2.5rem] border-2 border-primary/10 shadow-2xl">
                            {categories.map(c => (
                                <button
                                    key={c}
                                    onClick={() => setFilter(c)}
                                    className={`px-8 lg:px-10 py-3 lg:py-4 rounded-[1.5rem] font-black text-[10px] lg:text-[11px] uppercase tracking-widest transition-all duration-300 relative group overflow-hidden ${filter === c
                                        ? 'bg-primary text-white scale-105 shadow-xl'
                                        : 'bg-transparent text-foreground/40 hover:text-primary hover:bg-primary/5'
                                        }`}
                                >
                                    <span className="relative z-10">{c}</span>
                                    {filter === c && (
                                        <motion.div layoutId="activeFilter" className="absolute inset-0 bg-primary z-0" />
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>

                    <motion.div
                        layout
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        <AnimatePresence mode="popLayout">
                            {filtered.map((photo) => (
                                <motion.div
                                    key={photo.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    whileHover={{ y: -15 }}
                                    transition={{ duration: 0.6 }}
                                    className="relative group rounded-[2.5rem] lg:rounded-[3.5rem] overflow-hidden shadow-2xl h-[450px] lg:h-[550px] border border-foreground/5 hover:border-primary/20 transition-all duration-700"
                                >
                                    <img src={photo.url} alt={photo.cat} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />

                                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-10">
                                        <div className="flex justify-between items-end border-t border-primary/20 pt-6 transform translate-y-10 group-hover:translate-y-0 transition-transform duration-500">
                                            <div className="space-y-1">
                                                <span className="text-primary font-black text-[10px] uppercase tracking-widest block">{photo.cat}</span>
                                                <h3 className="text-2xl lg:text-3xl font-black text-white uppercase tracking-tight">{photo.title}</h3>
                                            </div>
                                            <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center text-white shadow-xl active:scale-90 transition-transform cursor-pointer">
                                                <Maximize2 size={24} />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="absolute top-6 right-6 bg-background/80 backdrop-blur-md px-5 py-2 rounded-full border border-primary/10 shadow-lg z-20 group-hover:opacity-0 transition-opacity">
                                        <span className="text-primary font-black text-[9px] uppercase tracking-widest">{photo.cat}</span>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </section>

            <Footer />
        </main>
    );
};

export default GalleryPage;

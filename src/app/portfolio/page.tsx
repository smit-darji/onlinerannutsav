"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion, AnimatePresence } from "framer-motion";

const categories = ["All", "Tents", "Activities", "Landscape"];

const items = [
    { id: 1, category: "Tents", img: "https://images.unsplash.com/photo-1590487988339-4db8867a686b?auto=format&fit=crop&q=80&w=800" },
    { id: 2, category: "Landscape", img: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=80&w=800" },
    { id: 3, category: "Activities", img: "https://images.unsplash.com/photo-1623865293233-066e4450146e?auto=format&fit=crop&q=80&w=800" },
    { id: 4, category: "Tents", img: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&q=80&w=800" },
    { id: 5, category: "Landscape", img: "https://images.unsplash.com/photo-1502404790914-7c98a7026517?auto=format&fit=crop&q=80&w=800" },
    { id: 6, category: "Activities", img: "https://images.unsplash.com/photo-1533667580612-658a44034676?auto=format&fit=crop&q=80&w=800" },
];

const PortfolioPage = () => {
    const [activeTab, setActiveTab] = useState("All");

    const filteredItems = activeTab === "All" ? items : items.filter(item => item.category === activeTab);

    return (
        <main className="min-h-screen bg-background">
            <Navbar />

            <section className="pt-40 pb-20">
                <div className="container mx-auto px-4 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-black mb-12"
                    >
                        Our <span className="text-primary">Gallery</span>
                    </motion.h1>

                    <div className="flex flex-wrap justify-center gap-4 mb-16">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveTab(cat)}
                                className={`px-8 py-3 rounded-full font-bold transition-all ${activeTab === cat
                                        ? "bg-primary text-white shadow-xl shadow-primary/20"
                                        : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <AnimatePresence>
                            {filteredItems.map((item) => (
                                <motion.div
                                    key={item.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.8 }}
                                    transition={{ duration: 0.4 }}
                                    className="relative aspect-square rounded-[2rem] overflow-hidden group shadow-xl"
                                >
                                    <img src={item.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Gallery item" />
                                    <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <span className="bg-white text-primary px-6 py-2 rounded-full font-bold shadow-lg">View Full</span>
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

export default PortfolioPage;

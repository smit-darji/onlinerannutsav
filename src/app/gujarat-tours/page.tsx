"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Compass, Landmark, Trees, TowerControl as Tower, ArrowRight } from "lucide-react";

const tours = [
    {
        name: "Statue of Unity Tour",
        desc: "Visit the world's tallest statue and the surrounding Valley of Flowers and Sardar Sarovar Dam.",
        icon: Tower,
        theme: "blue"
    },
    {
        name: "Dwarka - Somnath Pilgrimage",
        desc: "A spiritual journey to the holy land of Lord Krishna and the first Jyotirlinga of Shiva.",
        icon: Landmark,
        theme: "amber"
    },
    {
        name: "Wildlife & Beach Safari",
        desc: "Explore the Gir Lion sanctuary and the serene beaches of Diu and Mandvi.",
        icon: Trees,
        theme: "green"
    },
    {
        name: "Ahmedabad Heritage Walk",
        desc: "Discover India's first UNESCO World Heritage City and its unique Pol architecture.",
        icon: Compass,
        theme: "rose"
    }
];

const GujaratToursPage = () => {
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

                <div className="container mx-auto px-4 relative z-20 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h4 className="text-primary font-black uppercase tracking-[0.4em] text-[10px] mb-6 underline underline-offset-8">Explore Beyond Kutch</h4>
                        <h1 className="text-5xl md:text-7xl font-black mb-8 text-white leading-none tracking-tight">
                            Gujarat <br /><span className="text-primary italic">Journeys</span>
                        </h1>
                        <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto font-medium leading-relaxed italic border-x-2 border-primary/20 px-8">
                            Extend your journey across the vibrant state of Gujarat with our curated heritage and nature tours.
                        </p>
                    </motion.div>
                </div>
            </section>

            <section className="py-20 lg:py-24 bg-pattern">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
                        {tours.map((tour, idx) => (
                            <motion.div
                                key={tour.name}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                whileHover={{ y: -12 }}
                                className="bg-white dark:bg-foreground/5 p-10 rounded-[2.5rem] shadow-2xl border-2 border-primary/5 hover:border-primary/20 group transition-all duration-500 overflow-hidden"
                            >
                                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-6 transition-transform ${tour.theme === 'blue' ? 'bg-blue-500/10 text-blue-500' :
                                    tour.theme === 'amber' ? 'bg-amber-500/10 text-amber-500' :
                                        tour.theme === 'green' ? 'bg-green-500/10 text-green-500' :
                                            'bg-rose-500/10 text-rose-500'
                                    }`}>
                                    <tour.icon size={32} />
                                </div>
                                <h3 className="text-xl font-black mb-4 uppercase tracking-tight text-foreground">{tour.name}</h3>
                                <p className="text-foreground/60 dark:text-gray-400 mb-8 leading-relaxed font-semibold italic text-sm">
                                    {tour.desc}
                                </p>
                                <a
                                    href="https://www.risinggujarat.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-3 text-primary font-black uppercase tracking-widest text-[10px] hover:gap-5 transition-all"
                                >
                                    Explore More <ArrowRight size={14} />
                                </a>
                            </motion.div>
                        ))}
                    </div>

                    {/* Custom Tour CTA */}
                    <div className="bg-foreground text-white rounded-[3rem] p-10 md:p-16 lg:p-20 flex flex-col lg:flex-row items-center justify-between gap-12 border-b-8 border-primary relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-3xl pointer-events-none" />
                        <div className="max-w-xl text-center lg:text-left relative z-10">
                            <h2 className="text-3xl md:text-5xl font-black mb-6 leading-tight">Want a <span className="text-primary italic">Customized</span> <br />State Tour?</h2>
                            <p className="text-lg text-white/50 font-medium">We design personalized itineraries across Gujarat based on your interests and travel style.</p>
                        </div>
                        <button className="bg-primary text-white px-10 py-5 rounded-xl font-black text-lg whitespace-nowrap shadow-2xl hover:scale-105 active:scale-95 transition-all uppercase tracking-widest relative z-10">
                            Request Itinerary
                        </button>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
};

export default GujaratToursPage;

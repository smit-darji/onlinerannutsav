"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";
import ImageWithFallback from "./ImageWithFallback";

const packages = [
    {
        title: "1 Night / 2 Days",
        duration: "Quick Escape",
        features: ["Standard AC/Non-AC Tent", "Kutchi Traditional Meals", "White Rann Sunset Visit", "Transfer from Bhuj"],
        image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=80&w=800",
        price: "Starting ₹8,500*",
    },
    {
        title: "2 Nights / 3 Days",
        duration: "Classic Experience",
        features: ["Premium Luxury Stay", "Kalo Dungar Heritage Tour", "Cultural Folk Performances", "Daily Traditional Buffet"],
        image: "/images/luxury-tent.png",
        price: "Starting ₹18,500*",
        popular: true,
    },
    {
        title: "3 Nights / 4 Days",
        duration: "In-depth Exploration",
        features: ["Road to Heaven Dholavira", "Mandvi Beach Excursion", "Bhuj City Sightseeing", "All Inclusive Transport"],
        image: "/images/dholavira-road.png",
        price: "Starting ₹26,500*",
    },
];

const Packages = () => {
    return (
        <section id="packages" className="py-24 bg-foreground/[0.03] relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-background to-transparent" />
            <div className="absolute inset-0 z-0 pointer-events-none opacity-5">
                <div className="bg-pattern w-full h-full" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-10 text-center md:text-left">
                    <div className="max-w-2xl">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="flex items-center gap-4 mb-4 justify-center md:justify-start"
                        >
                            <span className="w-12 h-1 bg-primary rounded-full" />
                            <span className="text-primary font-black uppercase tracking-[0.3em] text-[10px] underline underline-offset-8">Curated Journeys</span>
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1, duration: 0.6 }}
                            className="text-4xl md:text-6xl font-black text-foreground leading-[1.1]"
                        >
                            Select Your <br />
                            <span className="text-primary italic">Perfect Stay</span>
                        </motion.h2>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {packages.map((pkg, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            whileHover={{ y: -10 }}
                            className={`relative group bg-background rounded-[2.5rem] overflow-hidden shadow-2xl border-2 ${pkg.popular ? 'border-primary' : 'border-foreground/5'} transition-all`}
                        >
                            {pkg.popular && (
                                <div className="absolute top-6 right-6 z-20 bg-primary text-white text-[9px] font-black px-4 py-2 rounded-full uppercase tracking-widest animate-pulse">
                                    Best Choice
                                </div>
                            )}

                            <div className="relative h-64 overflow-hidden">
                                <ImageWithFallback
                                    src={pkg.image}
                                    alt={pkg.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#001828] via-[#001828]/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                                <div className="absolute bottom-6 left-6">
                                    <h4 className="text-primary font-black text-[9px] uppercase tracking-widest mb-2 shadow-sm">{pkg.duration}</h4>
                                    <h3 className="text-2xl font-black text-white leading-tight">{pkg.title}</h3>
                                </div>
                            </div>

                            <div className="p-8 lg:p-10">
                                <ul className="space-y-4 mb-10">
                                    {pkg.features.map((feat, i) => (
                                        <li key={i} className="flex items-start gap-3 text-foreground/60 font-semibold group-hover:text-foreground transition-colors">
                                            <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-1">
                                                <CheckCircle2 size={12} className="text-primary" />
                                            </div>
                                            <span className="text-base leading-tight">{feat}</span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="flex items-center justify-between gap-4 border-t border-foreground/5 pt-8">
                                    <div className="text-xl font-black text-primary">
                                        {pkg.price}
                                    </div>
                                    <Link
                                        href={pkg.title.includes("1 Night") ? "/packages/1n-2d" :
                                            pkg.title.includes("2 Night") ? "/packages/2n-3d" :
                                                "/packages/3n-4d"}
                                        className="bg-foreground text-background px-6 py-3 rounded-xl font-black text-[11px] uppercase tracking-widest hover:bg-primary hover:text-white transition-all active:scale-95 shadow-xl"
                                    >
                                        Details
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="flex justify-center mt-16">
                    <Link href="/packages" className="group flex items-center gap-4 bg-foreground text-background px-10 py-5 rounded-2xl font-black text-lg uppercase tracking-widest hover:bg-primary hover:text-white hover:scale-105 transition-all shadow-xl active:scale-95">
                        View All Packages <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Packages;

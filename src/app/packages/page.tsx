"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";
import ImageWithFallback from "@/components/ImageWithFallback";

const allPackages = [
    {
        title: "1 Night / 2 Days",
        duration: "Quick",
        tagline: "The Essential White Rann Escape",
        desc: "A perfect choice for busy travelers. Covers the core of the White Rann including sunset and sunrise views.",
        url: "/packages/1n-2d",
        img: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=80&w=800",
    },
    {
        title: "2 Nights / 3 Days",
        duration: "Classic",
        tagline: "Culture & Heritage Exploration",
        desc: "Includes visits to Kala Dungar (Black Hill) and local handicraft villages for a more immersive cultural stay.",
        url: "/packages/2n-3d",
        img: "https://images.unsplash.com/photo-1590487988339-4db8867a686b?auto=format&fit=crop&q=80&w=800",
    },
    {
        title: "3 Nights / 4 Days",
        duration: "Grand",
        tagline: "The Full Kutch Experience",
        desc: "Our most comprehensive package. Covers the White Rann, Kala Dungar, Mandvi Beach, and legacy palaces.",
        url: "/packages/3n-4d",
        img: "https://images.unsplash.com/photo-1623865293233-066e4450146e?auto=format&fit=crop&q=80&w=800",
    },
    {
        title: "Special Dates",
        duration: "Limited",
        tagline: "Full Moon & New Year Specials",
        desc: "Exclusive packages for the Full Moon nights, New Year's Eve, and Valentine's Day in the pristine desert.",
        url: "/packages/special-dates",
        img: "https://images.unsplash.com/photo-1502404790914-7c98a7026517?auto=format&fit=crop&q=80&w=800",
    }
];

const PackagesPage = () => {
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
                        <h4 className="text-primary font-black uppercase tracking-[0.4em] text-[10px] mb-6 underline underline-offset-8">Curated Journeys</h4>
                        <h1 className="text-5xl md:text-7xl font-black mb-8 text-white leading-none tracking-tight">
                            Desert <br /><span className="text-primary italic">Packages</span>
                        </h1>
                        <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto font-medium leading-relaxed italic border-x-2 border-primary/20 px-8">
                            Choose the perfect duration for your magical journey through the salt flats of Kutch.
                        </p>
                    </motion.div>
                </div>
            </section>

            <section className="py-20 lg:py-24 bg-pattern">
                <div className="container mx-auto px-4 relative">
                    <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
                        {allPackages.map((pkg, idx) => (
                            <motion.div
                                key={pkg.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: idx * 0.1 }}
                                whileHover={{ y: -15 }}
                                className="bg-white dark:bg-foreground/5 rounded-[3rem] lg:rounded-[4rem] overflow-hidden shadow-2xl border-2 border-primary/5 hover:border-primary/20 flex flex-col h-full group transition-all duration-700"
                            >
                                <div className="relative h-[350px] lg:h-[450px] overflow-hidden">
                                    <ImageWithFallback src={pkg.img} alt={pkg.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/20 to-transparent opacity-80" />
                                    <div className="absolute bottom-8 left-8 right-8 lg:bottom-12 lg:left-12 lg:right-12 flex justify-between items-end border-t border-primary/20 pt-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                        <div className="max-w-[70%]">
                                            <h3 className="text-3xl lg:text-4xl font-black text-white mb-2 uppercase tracking-tight">{pkg.title}</h3>
                                            <p className="text-primary font-black text-[9px] lg:text-[10px] uppercase tracking-[0.2em]">{pkg.tagline}</p>
                                        </div>
                                        <div className="bg-white/10 backdrop-blur-md border border-white/20 text-white text-[9px] lg:text-[10px] font-black px-5 lg:px-6 py-2.5 lg:py-3 rounded-full uppercase tracking-widest">
                                            {pkg.duration}
                                        </div>
                                    </div>
                                </div>
                                <div className="p-10 lg:p-14 flex flex-col justify-between flex-grow">
                                    <div>
                                        <p className="text-base lg:text-lg text-foreground/60 dark:text-gray-400 mb-10 leading-relaxed font-semibold italic">
                                            "{pkg.desc}"
                                        </p>
                                        <div className="grid grid-cols-2 gap-4 lg:gap-6 mb-12">
                                            {[1, 2, 3, 4].map(i => (
                                                <div key={i} className="flex items-center gap-3">
                                                    <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                                        <CheckCircle2 size={12} className="text-primary" />
                                                    </div>
                                                    <span className="text-[11px] lg:text-xs font-black text-foreground/40 uppercase tracking-tight truncate">Included Benefit</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <Link
                                        href={pkg.url}
                                        className="w-full bg-[#001828] dark:bg-primary text-white py-5 rounded-xl font-black flex items-center justify-center gap-3 hover:gap-6 transition-all uppercase text-xs tracking-widest shadow-xl shadow-primary/10"
                                    >
                                        View details <ArrowRight size={18} />
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
};

export default PackagesPage;

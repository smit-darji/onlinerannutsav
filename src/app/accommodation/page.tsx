"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Maximize2, Check, ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import ImageWithFallback from "@/components/ImageWithFallback";

const tentTypes = [
    {
        name: "Darbari Suite",
        size: "1600 sq. ft.",
        desc: "Experience the pinnacle of royal desert living at Rann Utsav. Multiple bedrooms, private lounges, and exquisite traditional decor.",
        image: "/images/luxury-tent.png",
        features: ["Master Bedroom", "Private Lounge", "Premium Toiletries", "AC & Geyser", "Royal Decor"],
    },
    {
        name: "Dholavira Luxury Tent",
        size: "1100 sq. ft.",
        desc: "Stay where the sky touches the earth. Our exclusive Dholavira tents offer a peaceful retreat with a direct view of the viral 'Road to Heaven'.",
        image: "/images/dholavira-tents.png",
        features: ["Road to Heaven View", "Heritage Interiors", "Private Veranda", "Sustainable Living", "Ethnic Bedding"],
    },
    {
        name: "Rajwadi Suite",
        size: "900 sq. ft.",
        desc: "A perfect blend of heritage and comfort. Spaciously designed with a focus on traditional Kutchi aesthetics.",
        image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=80&w=1200",
        features: ["Themed Interiors", "Electronic Safe", "Daily Housekeeping", "Sitting Area", "Mini Fridge"],
    },
    {
        name: "Premium Tents",
        size: "474 sq. ft.",
        desc: "Modern nomadic elegance. These tents provide close proximity to the White Desert while ensuring a high level of comfort.",
        image: "https://images.unsplash.com/photo-1623865293233-066e4450146e?auto=format&fit=crop&q=80&w=1200",
        features: ["AC & Heating", "Twin/Double Bed", "Veranda", "Tea/Coffee Maker", "Modern Bath"],
    },
];

const AccommodationPage = () => {
    return (
        <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
            <Navbar />

            <section className="pt-40 lg:pt-56 pb-24 lg:pb-40 relative overflow-hidden bg-[#001828]">
                <div className="absolute inset-x-0 bottom-0 h-40 lg:h-64 bg-gradient-to-t from-background to-transparent z-10" />
                <div className="absolute inset-0 opacity-40">
                    <img src="/images/hero-rann.png" alt="Background" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-[#001828]/60" />
                </div>

                <div className="container mx-auto px-4 relative z-20 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                    >
                        <h4 className="text-primary font-black uppercase tracking-[0.4em] text-[10px] mb-4 underline underline-offset-8">Royal Heritage Stay</h4>
                        <h1 className="text-5xl md:text-7xl font-black mb-6 text-white leading-none tracking-tight">
                            Luxe <br /><span className="text-primary italic">Living</span>
                        </h1>
                        <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto font-medium leading-relaxed italic border-x-2 border-primary/20 px-8">
                            Experience the legendary Rann Tent City with our premium handcrafted suites and eco-luxe Dholavira retreats.
                        </p>
                    </motion.div>
                </div>
            </section>

            <section className="py-20 lg:py-32 bg-pattern">
                <div className="container mx-auto px-4">
                    <div className="space-y-16 lg:space-y-20">
                        {tentTypes.map((tent, idx) => (
                            <motion.div
                                key={tent.name}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                                className="relative"
                            >
                                {/* Divider between tent cards */}
                                {idx > 0 && (
                                    <div className="absolute -top-8 lg:-top-10 left-1/2 -translate-x-1/2 flex items-center gap-4 w-full max-w-md">
                                        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
                                        <Sparkles size={16} className="text-primary/40" />
                                        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
                                    </div>
                                )}

                                {/* Tent Card */}
                                <div className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-20 items-center bg-background rounded-[3rem] lg:rounded-[4rem] p-6 lg:p-10 border-2 border-foreground/5 hover:border-primary/20 shadow-xl hover:shadow-2xl transition-all duration-700`}>
                                    <div className="lg:w-1/2 w-full relative group">
                                        <div className="overflow-hidden rounded-[2rem] lg:rounded-[3rem] shadow-2xl">
                                            <ImageWithFallback
                                                src={tent.image}
                                                alt={tent.name}
                                                className="w-full h-[350px] lg:h-[500px] object-cover group-hover:scale-110 transition-transform duration-1000"
                                            />
                                        </div>
                                        <div className="absolute top-6 left-6 bg-background backdrop-blur-md px-5 py-2.5 rounded-xl flex items-center gap-3 border-2 border-foreground/10 shadow-lg z-10 transition-transform group-hover:scale-105">
                                            <Maximize2 size={18} className="text-primary" />
                                            <span className="font-black text-[12px] tracking-widest uppercase text-foreground">{tent.size}</span>
                                        </div>
                                    </div>

                                    <div className="lg:w-1/2 w-full">
                                        <h4 className="text-primary font-black uppercase tracking-[0.3em] text-[10px] mb-4">Tent Category</h4>
                                        <h2 className="text-3xl md:text-5xl font-black mb-6 text-foreground leading-tight uppercase tracking-tight">{tent.name}</h2>
                                        <p className="text-base md:text-lg text-foreground/60 mb-8 leading-relaxed font-medium italic border-l-4 border-primary/20 pl-6">
                                            {tent.desc}
                                        </p>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                                            {tent.features.map(feat => (
                                                <div key={feat} className="flex items-center gap-3 group/feat">
                                                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center group-hover/feat:bg-primary transition-all duration-300">
                                                        <Check size={14} className="text-primary group-hover/feat:text-white" />
                                                    </div>
                                                    <span className="font-black text-xs text-foreground/70 uppercase tracking-tight">{feat}</span>
                                                </div>
                                            ))}
                                        </div>
                                        <Link
                                            href="/contact"
                                            className="inline-flex items-center gap-3 bg-[#001828] dark:bg-primary text-white px-8 py-4 rounded-xl font-black text-[11px] uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl shadow-primary/20"
                                        >
                                            Check Dates <ArrowRight size={16} />
                                        </Link>
                                    </div>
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

export default AccommodationPage;

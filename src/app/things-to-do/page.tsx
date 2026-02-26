"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion, useScroll, useTransform } from "framer-motion";
import { Zap, Music, Users, Wind, Bike, Telescope, MapPin, ArrowRight } from "lucide-react";
import { useRef } from "react";
import ImageWithFallback from "@/components/ImageWithFallback";

const activities = [
    {
        category: "Adventure Zone",
        tagline: "High-Octane Desert Thrills",
        items: [
            { name: "Para Motoring", desc: "Soar high above the salt flats for an eagle-eye view of the Great Rann. The ultimate adrenaline rush.", icon: Wind, color: "bg-blue-600", image: "/images/paramotoring-action.png" },
            { name: "ATV Off-Roading", desc: "Command the sands on powerful 4x4 ATVs. Navigate dunes and salt paths with pure power.", icon: Bike, color: "bg-amber-600", image: "/images/atv-drift.png" },
            { name: "Giant Zipline", desc: "Glide through the desert breeze on our professional-grade zip line system.", icon: Zap, color: "bg-emerald-600" },
        ]
    },
    {
        category: "Sightseeing",
        tagline: "Explore the Salt Frontiers",
        items: [
            { name: "Road to Heaven", desc: "Experience the viral 'Road to Heaven' leading to Dholavira. A black road cutting through endless white salt.", icon: MapPin, color: "bg-sky-700", image: "/images/dholavira-road.png" },
            { name: "Kala Dungar", desc: "The highest point in Kutch, offering a panoramic view of the Great Rann.", icon: MapPin, color: "bg-stone-700", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=80&w=1200" },
            { name: "Mandvi Beach", desc: "A serene white sand beach with a beautiful palace backdrop.", icon: MapPin, color: "bg-indigo-700", image: "https://images.unsplash.com/photo-1623865293233-066e4450146e?auto=format&fit=crop&q=80&w=1200" },
        ]
    },
    {
        category: "Kutchi Soul",
        tagline: "Culture, Heritage & Peace",
        items: [
            { name: "Folk Carnival", desc: "Traditional Siddi Dhamal and Kutchi music performances under the moonlight.", icon: Music, color: "bg-rose-600", image: "/images/kutch_cultural_dance_siddi_dhamal_1772096285536.png" },
            { name: "Camel Safari", desc: "The timeless desert journey. Enjoy a slow-paced trek as the sun sets over the horizon.", icon: Users, color: "bg-primary", image: "https://images.unsplash.com/photo-1590487988339-4db8867a686b?auto=format&fit=crop&q=80&w=1200" },
            { name: "Infinity Stargazing", desc: "Unmatched clarity. Witness the Milky Way and planets with our high-power telescopes.", icon: Telescope, color: "bg-violet-700" },
        ]
    }
];

const ThingsToDoPage = () => {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ["start start", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], [0, 200]);

    return (
        <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
            <Navbar />

            <section ref={targetRef} className="relative pt-48 lg:pt-64 pb-32 lg:pb-48 overflow-hidden bg-foreground">
                <div className="absolute inset-x-0 bottom-0 h-48 lg:h-64 bg-gradient-to-t from-background to-transparent z-10" />
                <div className="absolute inset-0 opacity-40 z-0">
                    <img src="/images/hero-rann.png" alt="Background" className="w-full h-full object-cover blur-sm" />
                    <div className="absolute inset-0 bg-foreground/60" />
                </div>

                <motion.div
                    style={{ y }}
                    className="absolute top-20 right-20 opacity-20 pointer-events-none lg:block hidden z-20"
                >
                    <Wind size={250} className="text-primary rotate-12" />
                </motion.div>

                <div className="container mx-auto px-4 relative z-20 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h4 className="text-primary font-black uppercase tracking-[0.4em] text-[10px] mb-6 underline underline-offset-8">Experience Kutch</h4>
                        <h1 className="text-5xl md:text-7xl font-black mb-8 text-white leading-none tracking-tight">
                            Activity <br /><span className="text-primary italic">City</span>
                        </h1>
                        <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto font-medium leading-relaxed italic border-x-2 border-primary/20 px-8">
                            Discover the perfect balance of heart-pounding adventure and serene cultural immersion.
                        </p>
                    </motion.div>
                </div>
            </section>

            <section className="py-20 lg:py-24 bg-pattern">
                <div className="container mx-auto px-4">
                    <div className="space-y-24 lg:space-y-32">
                        {activities.map((cat, catIdx) => (
                            <div key={cat.category} className="group/cat">
                                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                                    <div className="max-w-2xl">
                                        <motion.h4
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            className="text-primary font-black uppercase tracking-[0.3em] text-[10px] mb-4"
                                        >
                                            {cat.tagline}
                                        </motion.h4>
                                        <motion.h2
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            className="text-4xl md:text-6xl font-black text-foreground leading-tight uppercase tracking-tight"
                                        >
                                            {cat.category}
                                        </motion.h2>
                                    </div>
                                    <div className="h-1 bg-primary/10 flex-grow mx-10 hidden lg:block rounded-full overflow-hidden">
                                        <div className="h-full bg-primary/30 w-0 group-hover/cat:w-full transition-all duration-1000" />
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    {cat.items.map((item, idx) => (
                                        <motion.div
                                            key={item.name}
                                            initial={{ opacity: 0, y: 30 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: idx * 0.1, duration: 0.6 }}
                                            whileHover={{ y: -12 }}
                                            className="bg-white dark:bg-foreground/5 p-10 lg:p-12 rounded-[3.5rem] shadow-2xl border-2 border-primary/5 hover:border-primary/40 transition-all duration-500 group relative overflow-hidden h-full flex flex-col"
                                        >
                                            <div className="absolute inset-0 opacity-[0.03] group-hover:opacity-[0.06] transition-opacity duration-1000">
                                                <ImageWithFallback
                                                    src={item.image}
                                                    alt={item.name}
                                                    className="w-full h-full object-cover grayscale"
                                                />
                                            </div>

                                            <div className={`${item.color} w-20 h-20 rounded-2xl flex items-center justify-center mb-8 text-white shadow-xl group-hover:scale-110 transition-transform duration-500 relative z-10`}>
                                                <item.icon size={36} />
                                            </div>
                                            <h3 className="text-2xl lg:text-3xl font-black mb-4 text-foreground leading-tight relative z-10 uppercase tracking-tight">{item.name}</h3>
                                            <p className="text-base lg:text-lg text-foreground/60 leading-relaxed font-semibold italic relative z-10 mb-8">
                                                {item.desc}
                                            </p>

                                            <div className="mt-auto pt-8 border-t border-primary/5 flex items-center gap-3 text-primary font-black text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-500 relative z-10">
                                                Begin Adventure <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
};

export default ThingsToDoPage;

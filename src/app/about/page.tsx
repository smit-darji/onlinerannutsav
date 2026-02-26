"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Heart, Award, Users, Globe, Shield, ArrowRight } from "lucide-react";

const stats = [
    { label: "Happy Guests", value: "5 Lac+", icon: Users },
    { label: "Elite Experience", value: "15+ Yrs", icon: Award },
    { label: "Official Partner", value: "Trusted", icon: Shield },
    { label: "Global Reach", value: "50+ Countries", icon: Globe },
];

const AboutPage = () => {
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
                        <h4 className="text-primary font-black uppercase tracking-[0.4em] text-[10px] mb-6 underline underline-offset-8">Our Legacy</h4>
                        <h1 className="text-5xl md:text-7xl font-black mb-8 text-white leading-none tracking-tight">
                            Celebrating <br /><span className="text-primary italic">The Great Rann</span>
                        </h1>
                        <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto font-medium leading-relaxed italic border-x-2 border-primary/20 px-8">
                            Since 2005, we have been showcasing the breathtaking beauty of the world's largest salt marsh to the world.
                        </p>
                    </motion.div>
                </div>
            </section>

            <section className="py-20 lg:py-24 bg-pattern">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-32">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <h4 className="text-primary font-black uppercase tracking-[0.3em] text-[10px] mb-4">The Vision</h4>
                            <h2 className="text-4xl md:text-5xl font-black mb-8 text-foreground leading-tight uppercase tracking-tight">
                                More Than Just <br /><span className="text-primary italic">A Festival</span>
                            </h2>
                            <p className="text-lg text-foreground/70 dark:text-gray-400 mb-8 leading-relaxed font-semibold italic border-l-4 border-primary/20 pl-6">
                                The Rann Utsav is a beacon of Gujarati culture, a three-month-long celebration that transforms the white desert into a vibrant carnival of art and life.
                            </p>
                            <p className="text-base text-foreground/50 mb-10 leading-relaxed font-medium">
                                We are committed to preserving the heritage of Kutch while providing a world-class luxury experience. Every guest journey we craft is a tribute to the legendary hospitality of Gujarat.
                            </p>
                            <button className="bg-foreground text-white dark:bg-primary px-8 py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl shadow-primary/20 flex items-center gap-3">
                                Explore Our Story <ArrowRight size={14} />
                            </button>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8 }}
                            className="relative"
                        >
                            <div className="relative z-10 rounded-[3rem] lg:rounded-[4rem] overflow-hidden shadow-2xl border-2 border-primary/5 group">
                                <img src="https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=80&w=1200" alt="Rann Desert" className="w-full h-[500px] lg:h-[600px] object-cover group-hover:scale-110 transition-transform duration-1000" />
                                <div className="absolute inset-0 bg-primary/10 group-hover:opacity-0 transition-opacity" />
                            </div>
                            <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-primary/20 rounded-full blur-[100px] pointer-events-none opacity-50" />
                        </motion.div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8 mb-32">
                        {stats.map((stat, idx) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-white dark:bg-foreground/5 p-8 lg:p-12 rounded-[2.5rem] lg:rounded-[3.5rem] text-center border-2 border-primary/5 shadow-2xl group hover:border-primary/20 transition-all duration-500"
                            >
                                <div className="w-12 h-12 lg:w-16 lg:h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mx-auto mb-8 group-hover:bg-primary group-hover:text-white transition-all transform group-hover:rotate-6 duration-500 shadow-xl">
                                    <stat.icon size={28} />
                                </div>
                                <div className="text-3xl lg:text-4xl font-black text-foreground mb-3">{stat.value}</div>
                                <div className="text-foreground/40 font-black uppercase tracking-[0.2em] text-[10px]">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="bg-foreground text-white rounded-[3rem] p-12 lg:p-24 relative overflow-hidden border-b-8 border-primary">
                        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 blur-[120px] pointer-events-none" />
                        <div className="relative z-10 max-w-4xl">
                            <h2 className="text-3xl md:text-5xl font-black mb-10 leading-tight">Our Commitment to <br /><span className="text-primary italic">Sustainability</span></h2>
                            <p className="text-xl text-white/50 leading-relaxed mb-16 font-medium border-l-4 border-primary/20 pl-8 italic">
                                We believe in "Responsible Tourism". Every booking supports local artisans and contributes to the conservation of the Kutch ecosystem.
                            </p>
                            <div className="grid md:grid-cols-2 gap-10">
                                <div className="flex gap-6 items-start">
                                    <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center shrink-0 shadow-lg shadow-primary/20">
                                        <Users size={24} />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-black mb-2 uppercase tracking-tight">Empowering Local</h4>
                                        <p className="text-white/40 text-base font-medium">Direct support to 500+ artisan families in Kutch.</p>
                                    </div>
                                </div>
                                <div className="flex gap-6 items-start">
                                    <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                                        <Globe size={24} className="text-primary" />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-black mb-2 uppercase tracking-tight">Eco-Vision</h4>
                                        <p className="text-white/40 text-base font-medium">Sustainable practices to protect the delicate salt flats.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
};

export default AboutPage;

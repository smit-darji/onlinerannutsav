"use client";

import { motion } from "framer-motion";
import { Play, Calendar, Users, Wind, ChevronDown } from "lucide-react";
import { useTheme } from "./ThemeProvider";

const Hero = () => {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    return (
        <section className="relative min-h-[90vh] lg:min-h-screen flex items-center pt-20 overflow-hidden bg-[#001828]">
            {/* Background Image + Theme-Reactive Filter */}
            <div className="absolute inset-0 z-0">
                {/* Dark mode overlay — fades in/out */}
                <div
                    className="absolute inset-0 z-20"
                    style={{
                        background: isDark
                            ? 'linear-gradient(135deg, rgba(0,12,20,0.75) 0%, rgba(0,24,40,0.6) 100%)'
                            : 'linear-gradient(135deg, rgba(0,24,40,0.35) 0%, rgba(0,24,40,0.25) 100%)',
                        transition: 'background 600ms ease',
                    }}
                />
                {/* Warm sunset tint — visible in light, gone in dark */}
                <div
                    className="absolute inset-0 z-10"
                    style={{
                        background: 'linear-gradient(135deg, rgba(201,147,63,0.35) 0%, rgba(176,126,50,0.2) 50%, transparent 100%)',
                        opacity: isDark ? 0 : 1,
                        mixBlendMode: 'overlay',
                        transition: 'opacity 600ms ease',
                    }}
                />
                {/* Vignette */}
                <div className="absolute inset-0 z-30 pointer-events-none" style={{ background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,12,20,0.6) 100%)' }} />
                <img
                    src="/images/hero-rann.png"
                    alt="The White Rann of Kutch"
                    className="w-full h-full object-cover"
                    style={{
                        filter: isDark
                            ? 'brightness(0.55) contrast(1.2) saturate(0.7)'
                            : 'brightness(1) contrast(1) saturate(1)',
                        transition: 'filter 600ms ease',
                    }}
                />
            </div>

            {/* LIVE MOVING OBJECTS: Animated icons for flair */}
            <div className="absolute inset-0 z-[15] pointer-events-none overflow-hidden opacity-30">
                <motion.div
                    animate={{ x: [-100, 1500], y: [100, 150] }}
                    transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
                    className="absolute top-20 left-0"
                >
                    <Wind className="text-primary/40" size={60} />
                </motion.div>
            </div>

            <div className="container mx-auto px-4 z-20">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center lg:text-left"
                    >
                        <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-md border border-primary/30 px-4 py-1.5 rounded-full mb-6 mx-auto lg:mx-0">
                            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                            <span className="text-primary font-bold text-[10px] uppercase tracking-widest">Official Booking Partner</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[1.1] mb-8 uppercase tracking-tight">
                            The Great <br />
                            <span className="text-primary italic">Rann Utsav</span>
                        </h1>
                        <p className="text-lg md:text-xl text-white/80 mb-10 max-w-lg leading-relaxed font-medium mx-auto lg:mx-0">
                            Step into a world where the earth meets the sky in a blinding white horizon. A carnival of colors awaits in the heart of Kutch.
                        </p>
                        <div className="flex flex-wrap gap-4 md:gap-6 justify-center lg:justify-start">
                            <button className="bg-primary text-white px-8 py-4 rounded-xl font-black text-sm md:text-base hover:bg-[#b07e32] transition-all hover:scale-105 active:scale-95 shadow-xl shadow-primary/20 uppercase tracking-widest">
                                Book Your Stay
                            </button>
                            <button className="flex items-center gap-4 text-white font-bold group">
                                <div className="w-12 h-12 rounded-full border-2 border-white/20 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all">
                                    <Play size={20} fill="white" />
                                </div>
                                <span className="text-sm md:text-base uppercase tracking-widest">Play Film</span>
                            </button>
                        </div>
                    </motion.div>

                    {/* Hero Form - slightly bigger */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="hidden lg:block bg-[#001828] p-10 lg:p-12 rounded-[2.5rem] shadow-2xl border-t-8 border-primary max-w-xl ml-auto"
                    >
                        <h3 className="text-3xl font-black text-white mb-10 uppercase tracking-tight">Plan Your <span className="text-primary">Journey</span></h3>
                        <form className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-[11px] font-black uppercase tracking-widest text-primary ml-2">Full Name</label>
                                <input type="text" placeholder="Your Name" className="w-full bg-white/10 border-2 border-white/10 rounded-xl px-5 py-3.5 text-white placeholder:text-white/30 focus:outline-none focus:border-primary transition-all font-bold text-base" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[11px] font-black uppercase tracking-widest text-primary ml-2">Phone Number</label>
                                <input type="tel" placeholder="+91 00000 00000" className="w-full bg-white/10 border-2 border-white/10 rounded-xl px-5 py-3.5 text-white placeholder:text-white/30 focus:outline-none focus:border-primary transition-all font-bold text-base" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[11px] font-black uppercase tracking-widest text-primary ml-2">Choose Package</label>
                                <select className="w-full bg-white/10 border-2 border-white/10 rounded-xl px-5 py-3.5 text-white focus:outline-none focus:border-primary transition-all font-bold text-base appearance-none cursor-pointer">
                                    <option className="bg-[#001828] text-white">1 Night / 2 Days</option>
                                    <option className="bg-[#001828] text-white">2 Nights / 3 Days</option>
                                    <option className="bg-[#001828] text-white">3 Nights / 4 Days</option>
                                </select>
                            </div>
                            <button className="w-full bg-primary text-white py-5 rounded-xl font-black text-lg uppercase tracking-widest shadow-xl hover:bg-[#b07e32] hover:scale-[1.02] active:scale-95 transition-all">
                                Send Enquiry
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>

            {/* Bottom Controls Bar */}
            <div className="absolute bottom-8 left-0 w-full z-30 px-4 pointer-events-none">
                <div className="container mx-auto relative flex items-center justify-between lg:justify-end gap-6">

                    {/* Floating Stats - Fixed visibility & no truncation */}
                    <div className="flex flex-row gap-4 pointer-events-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-[#001828]/90 backdrop-blur-xl px-5 py-3 rounded-xl flex items-center gap-3 shadow-xl border border-primary/20"
                        >
                            <Users className="text-primary shrink-0" size={20} />
                            <div className="min-w-0">
                                <div className="text-lg font-black text-white leading-tight whitespace-nowrap">5 Lac+</div>
                                <div className="text-[8px] font-black uppercase tracking-widest text-white/50 whitespace-nowrap">Happy Guests</div>
                            </div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="bg-[#001828]/90 backdrop-blur-xl px-5 py-3 rounded-xl flex items-center gap-3 shadow-xl border border-primary/20"
                        >
                            <Calendar className="text-primary shrink-0" size={20} />
                            <div className="min-w-0">
                                <div className="text-lg font-black text-white leading-tight whitespace-nowrap">Nov - Feb</div>
                                <div className="text-[8px] font-black uppercase tracking-widest text-white/50 whitespace-nowrap">Season Glory</div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Scroll Explorer - PERFECTLY CENTERED */}
                    <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 pointer-events-auto cursor-pointer">
                        <span className="text-[9px] font-bold uppercase tracking-[0.4em] text-white/50 mb-1">Explore Glory</span>
                        <motion.div
                            animate={{
                                y: [0, 10, 0],
                                scale: [1, 1.1, 1],
                                opacity: [0.6, 1, 0.6]
                            }}
                            transition={{
                                duration: 2.5,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                            className="w-8 h-12 lg:w-9 lg:h-14 rounded-full border-2 border-primary/40 flex justify-center p-2"
                        >
                            <motion.div
                                animate={{ y: [0, 15, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                                className="w-1.5 h-1.5 bg-primary rounded-full"
                            />
                        </motion.div>
                        <ChevronDown size={20} className="text-primary animate-bounce mt-1" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;

"use client";

import { motion } from "framer-motion";
import { Wind, Bike, Music, Users, Calendar, MapPin, Telescope } from "lucide-react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

const activities = [
    {
        icon: <Wind size={28} />,
        title: "Para Motoring",
        desc: "Soar high above the salt flats for an eagle-eye view of the Great Rann. The ultimate adrenaline rush.",
        color: "bg-blue-600",
    },
    {
        icon: <Bike size={28} />,
        title: "ATV Off-Roading",
        desc: "Command the sands on powerful 4x4 ATVs. Navigate dunes and salt paths with pure power.",
        color: "bg-amber-600",
    },
    {
        icon: <Music size={28} />,
        title: "Kutchi Soul",
        desc: "Traditional Siddi Dhamal and Kutchi music performances under the moonlight.",
        color: "bg-rose-600",
    },
];

const stats = [
    { icon: <Users size={24} />, value: 500000, suffix: "+", label: "Happy Guests" },
    { icon: <Calendar size={24} />, value: 100, suffix: "+", label: "Daily Attractions" },
    { icon: <MapPin size={24} />, value: 25, suffix: "+", label: "Heritage Sites" },
    { icon: <Telescope size={24} />, value: 1, suffix: "M+", label: "Stars Visible" },
];

const Features = () => {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

    return (
        <section className="py-20 lg:py-24 bg-background relative overflow-hidden">
            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-10 text-center md:text-left">
                    <div className="max-w-2xl">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="flex items-center gap-4 mb-4 justify-center md:justify-start"
                        >
                            <span className="w-10 h-1 bg-primary rounded-full" />
                            <span className="text-primary font-black uppercase tracking-[0.3em] text-[10px]">Activity Hub</span>
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1, duration: 0.6 }}
                            className="text-4xl md:text-5xl font-black text-foreground leading-[1.1] uppercase tracking-tight"
                        >
                            Heart of <br /><span className="text-primary italic">Adventure</span>
                        </motion.h2>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-24">
                    {activities.map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="relative bg-foreground/[0.03] p-8 lg:p-10 rounded-[2.5rem] border-2 border-foreground/5 hover:border-primary/30 transition-all group overflow-hidden shadow-xl"
                        >
                            <div className={`${item.color} w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 mb-8 relative z-10`}>
                                {item.icon}
                            </div>
                            <h3 className="text-2xl lg:text-3xl font-black mb-4 text-foreground relative z-10 tracking-tight">{item.title}</h3>
                            <p className="text-base lg:text-lg text-foreground/50 leading-relaxed font-semibold relative z-10">
                                {item.desc}
                            </p>
                            <div className="mt-8 w-10 h-1 bg-primary/20 rounded-full group-hover:w-full transition-all duration-700 relative z-10" />
                        </motion.div>
                    ))}
                </div>

                {/* Counters */}
                <div ref={ref} className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 p-10 lg:p-14 bg-foreground/[0.03] rounded-[3.5rem] shadow-2xl border-2 border-foreground/5 relative">
                    {stats.map((stat, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: idx * 0.1 }}
                            className="text-center group"
                        >
                            <div className="flex flex-col items-center">
                                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-white group-hover:scale-110 transition-all duration-500 shadow-lg shadow-primary/5">
                                    {stat.icon}
                                </div>
                                <div className="text-4xl md:text-5xl lg:text-6xl font-black mb-1 flex items-center gap-1 text-foreground leading-none tracking-tighter">
                                    {inView ? <CountUp end={stat.value} duration={3} separator="," /> : "0"}
                                    <span className="text-primary italic">{stat.suffix}</span>
                                </div>
                                <div className="text-[9px] font-black text-foreground/40 uppercase tracking-[0.3em]">
                                    {stat.label}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;

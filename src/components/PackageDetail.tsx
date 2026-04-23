"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Check, Clock, MapPin, Calendar } from "lucide-react";

const PackageDetail = ({ title, duration, highlight, itn }: any) => {
    return (
        <main className="min-h-screen bg-background">
            <Navbar />
            <section className="pt-40 pb-24">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-16 mb-24">
                        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
                            <div className="flex items-center gap-4 mb-6">
                                <span className="bg-primary/10 text-primary px-4 py-2 rounded-full font-bold text-sm tracking-widest uppercase">{duration}</span>
                                <span className="text-gray-400 font-bold tracking-widest uppercase text-sm">Tour Package</span>
                            </div>
                            <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight">{title}</h1>
                            <p className="text-xl text-gray-500 mb-12 leading-relaxed">{highlight}</p>

                            <div className="space-y-6 mb-12">
                                <div className="flex gap-4 items-center">
                                    <div className="w-12 h-12 rounded-2xl bg-gray-50 dark:bg-gray-800 flex items-center justify-center text-primary"><Clock size={24} /></div>
                                    <div>
                                        <h4 className="font-bold">Duration</h4>
                                        <p className="text-gray-500">{duration}</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 items-center">
                                    <div className="w-12 h-12 rounded-2xl bg-gray-50 dark:bg-gray-800 flex items-center justify-center text-primary"><MapPin size={24} /></div>
                                    <div>
                                        <h4 className="font-bold">Destination</h4>
                                        <p className="text-gray-500">Dhordo, White Desert of Kutch</p>
                                    </div>
                                </div>
                            </div>

                            <button className="bg-primary text-white px-12 py-6 rounded-[2rem] font-black text-xl shadow-2xl shadow-primary/30 hover:scale-105 transition-all w-full md:w-auto">
                                Book This Package
                            </button>
                        </motion.div>

                        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="rounded-[4rem] overflow-hidden shadow-2xl h-[600px]">
                            <img src="https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=80&w=1200" alt={title} className="w-full h-full object-cover" />
                        </motion.div>
                    </div>

                    <div className="bg-gray-50 dark:bg-gray-900/40 rounded-[4rem] p-10 md:p-20">
                        <h2 className="text-4xl font-black mb-16 flex items-center gap-4">
                            <Calendar className="text-primary" size={36} />
                            Tour <span className="text-primary italic">Itinerary</span>
                        </h2>
                        <div className="space-y-12">
                            {itn.map((day: any, i: number) => (
                                <div key={i} className="flex gap-8 relative">
                                    <div className="flex flex-col items-center shrink-0">
                                        <div className="w-12 h-12 rounded-full bg-primary text-white font-black flex items-center justify-center relative z-10">{i + 1}</div>
                                        {i < itn.length - 1 && <div className="w-1 h-full bg-primary/10 -mt-2 mb-2" />}
                                    </div>
                                    <div className="pb-12">
                                        <h3 className="text-2xl font-bold mb-4">{day.title}</h3>
                                        <ul className="space-y-4">
                                            {day.points.map((p: string, j: number) => (
                                                <li key={j} className="flex items-start gap-3 text-gray-500 leading-relaxed">
                                                    <Check className="text-green-500 shrink-0 mt-1" size={18} />
                                                    {p}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </main>
    );
};

export default PackageDetail;

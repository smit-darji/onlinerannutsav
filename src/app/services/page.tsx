"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Tent, Car, Map, Utensils, Camera, Music } from "lucide-react";

const services = [
    { icon: <Tent size={40} />, title: "Luxury Tents", desc: "Experience glamping in our premium geodesic and Bhunga style tents with all modern amenities." },
    { icon: <Car size={40} />, title: "Guided Tours", desc: "Expert-led excursions to Kala Dungar, Mandvi Beach, and the deep White Salt Desert." },
    { icon: <Map size={40} />, title: "Travel Planning", desc: "Customized itineraries tailored to your needs, whether for family trips or solo adventure." },
    { icon: <Utensils size={40} />, title: "Fine Dining", desc: "Authentic Kutch flavoring combined with global cuisines prepared by master chefs." },
    { icon: <Camera size={40} />, title: "Photography", desc: "Special photo-walks during sunrise and sunset to capture the magical desert light." },
    { icon: <Music size={40} />, title: "Cultural Nights", desc: "Daily cultural events featuring folk music, dance, and traditional storytelling." },
];

const ServicesPage = () => {
    return (
        <main className="min-h-screen bg-background text-foreground">
            <Navbar />

            <section className="relative h-[40vh] flex items-center justify-center pt-20">
                <div className="absolute inset-0 bg-primary/20 z-0">
                    <div className="absolute inset-0 bg-pattern opacity-10" />
                </div>
                <div className="container mx-auto px-4 z-10 text-center">
                    <motion.h1
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-5xl md:text-7xl font-black text-primary"
                    >
                        Our Services
                    </motion.h1>
                </div>
            </section>

            <section className="py-24">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                whileHover={{ scale: 1.02 }}
                                className="glass p-10 rounded-[3rem] border-transparent hover:border-primary/30 transition-all shadow-lg hover:shadow-2xl"
                            >
                                <div className="text-primary mb-6">{service.icon}</div>
                                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                                <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg">
                                    {service.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
};

export default ServicesPage;

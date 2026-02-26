"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send, Clock } from "lucide-react";

const ContactPage = () => {
    return (
        <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
            <Navbar />

            {/* Cinematic Header */}
            <section className="relative pt-48 lg:pt-64 pb-32 lg:pb-48 overflow-hidden bg-[#001828]">
                <div className="absolute inset-x-0 bottom-0 h-48 lg:h-64 bg-gradient-to-t from-background to-transparent z-10" />
                <div className="absolute inset-0 opacity-40 z-0">
                    <img src="/images/hero-rann.png" alt="Background" className="w-full h-full object-cover blur-sm" />
                    <div className="absolute inset-0 bg-[#001828]/60" />
                </div>

                <div className="container mx-auto px-4 relative z-20 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h4 className="text-primary font-black uppercase tracking-[0.4em] text-[10px] mb-6 underline underline-offset-8">Support Center</h4>
                        <h1 className="text-5xl md:text-7xl font-black mb-8 text-white leading-none tracking-tight">
                            Get in <br /><span className="text-primary italic">Touch</span>
                        </h1>
                        <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto font-medium leading-relaxed italic border-x-2 border-primary/20 px-8">
                            Our dedicated concierge team is available 24/7 to assist with your luxury desert expedition planning.
                        </p>
                    </motion.div>
                </div>
            </section>

            <section className="py-20 lg:py-24 bg-background">
                <div className="container mx-auto px-4 relative">
                    <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
                        <div className="space-y-8">
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                className="bg-background p-10 rounded-[2.5rem] border-2 border-foreground/10 hover:border-primary/30 shadow-xl group transition-all duration-500 overflow-hidden"
                            >
                                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all transform group-hover:rotate-6 duration-500 shadow-xl">
                                    <Phone size={24} />
                                </div>
                                <h3 className="text-xl font-black mb-3 uppercase tracking-tight text-foreground">Direct Line</h3>
                                <p className="text-lg text-foreground/70 font-bold tracking-widest">+91 98257 00833</p>
                                <div className="flex items-center gap-2 mt-4 text-primary font-black text-[10px] uppercase tracking-widest opacity-60">
                                    <Clock size={12} /> Available 24 / 7
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.1 }}
                                className="bg-background p-10 rounded-[2.5rem] border-2 border-foreground/10 hover:border-primary/30 shadow-xl group transition-all duration-500 overflow-hidden"
                            >
                                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all transform group-hover:rotate-6 duration-500 shadow-xl">
                                    <Mail size={24} />
                                </div>
                                <h3 className="text-xl font-black mb-3 uppercase tracking-tight text-foreground">Email Desk</h3>
                                <p className="text-lg text-foreground/70 font-bold overflow-hidden truncate italic lowercase">info@onlinerannutsav.com</p>
                                <p className="text-foreground/30 text-[9px] mt-4 font-bold uppercase tracking-widest">Typical reply under 2 hrs</p>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.2 }}
                                className="bg-background p-10 rounded-[2.5rem] border-2 border-foreground/10 hover:border-primary/30 shadow-xl group transition-all duration-500 overflow-hidden"
                            >
                                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all transform group-hover:rotate-6 duration-500 shadow-xl">
                                    <MapPin size={24} />
                                </div>
                                <h3 className="text-xl font-black mb-3 uppercase tracking-tight text-foreground">Head Office</h3>
                                <p className="text-base text-foreground/50 leading-relaxed font-medium">
                                    418, Dream Square, Akhbarnagar, Ahmedabad-380013, Gujarat, India.
                                </p>
                            </motion.div>
                        </div>

                        {/* Contact Form - always dark bg with white text for consistent visibility */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            className="lg:col-span-2 bg-[#001828] text-white rounded-[3rem] p-10 md:p-14 lg:p-16 shadow-2xl relative overflow-hidden flex flex-col border-b-8 border-primary group"
                        >
                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-3xl pointer-events-none group-hover:bg-primary/10 transition-colors duration-1000" />

                            <div className="flex items-center gap-4 mb-12">
                                <div className="w-1 h-12 bg-primary rounded-full shadow-[0_0_15px_rgba(201,147,63,0.5)]" />
                                <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight">Drop a <span className="text-primary italic">Note</span></h2>
                            </div>

                            <form className="space-y-8 relative z-10">
                                <div className="grid md:grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-primary ml-4">Full Name</label>
                                        <input type="text" className="w-full bg-white/10 border-2 border-white/10 focus:border-primary rounded-2xl px-6 py-4 outline-none transition-all placeholder:text-white/30 text-base font-bold text-white" placeholder="John Doe" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-primary ml-4">Email Address</label>
                                        <input type="email" className="w-full bg-white/10 border-2 border-white/10 focus:border-primary rounded-2xl px-6 py-4 outline-none transition-all placeholder:text-white/30 text-base font-bold text-white" placeholder="your@email.com" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-[0.3em] text-primary ml-4">Tell us more</label>
                                    <textarea rows={5} className="w-full bg-white/10 border-2 border-white/10 focus:border-primary rounded-[2rem] px-6 py-6 outline-none transition-all resize-none placeholder:text-white/30 text-base font-bold text-white" placeholder="What are you looking for?"></textarea>
                                </div>
                                <button className="bg-primary text-white w-full py-5 rounded-2xl font-black text-lg uppercase tracking-widest shadow-xl hover:bg-[#b07e32] transition-all flex items-center justify-center gap-4 group/btn overflow-hidden">
                                    <span className="relative z-10">Send Brief</span>
                                    <Send size={20} className="relative z-10 group-hover/btn:translate-x-3 group-hover/btn:-translate-y-2 transition-transform duration-500" />
                                </button>
                            </form>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Map Section */}
            <section className="container mx-auto px-4 mb-24 lg:mb-32 group">
                <div className="h-[400px] lg:h-[500px] overflow-hidden rounded-[2.5rem] lg:rounded-[3.5rem] shadow-2xl relative border-4 border-foreground/5 group-hover:border-primary/20 transition-all duration-700">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117467.43673539824!2d72.50285994335938!3d23.0656752!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e848aba5bd449%3A0x4fcfd991ce599821!2sDream%20Square!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        className="grayscale contrast-125 dark:invert opacity-80 group-hover:opacity-100 transition-opacity duration-700"
                        loading="lazy"
                    />
                </div>
            </section>

            <Footer />
        </main>
    );
};

export default ContactPage;

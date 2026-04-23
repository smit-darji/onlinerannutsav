"use client";

import Link from "next/link";
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin, Send, ArrowUpRight } from "lucide-react";

const Footer = () => {
    return (
        <footer className="bg-[#001828] text-white pt-20 pb-10 overflow-hidden relative">
            {/* Top Gold Accent Bar */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />

            {/* Background Decoration */}
            <div className="absolute -top-48 -left-48 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Info */}
                    <div className="space-y-6">
                        <Link href="/" className="inline-block h-12 lg:h-14 group">
                            <img
                                src="/rannlogo2022-100h.png"
                                alt="Rann Utsav Logo"
                                className="h-full w-auto object-contain brightness-0 invert opacity-90 group-hover:opacity-100 transition-opacity"
                            />
                        </Link>
                        <p className="text-white/50 leading-relaxed font-medium text-sm max-w-xs">
                            Experience the magic of Kutch with the most trusted booking partner. We craft journeys that last a lifetime.
                        </p>
                        <div className="flex gap-4">
                            {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                                <Link key={i} href="#" className="w-10 h-10 rounded-xl border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-all text-white/40 hover:text-white group bg-white/5">
                                    <Icon size={18} className="group-hover:scale-110 transition-transform" />
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-sm font-black mb-8 uppercase tracking-[0.3em] text-primary">Explore</h4>
                        <ul className="space-y-4">
                            {["Packages", "Accommodation", "Gallery", "About Us", "Contact Us"].map((item, i) => (
                                <li key={i}>
                                    <Link href={`/${item.toLowerCase().replace(" ", "-")}`} className="text-white/50 hover:text-primary transition-all flex items-center justify-between group">
                                        <span className="font-black text-xs uppercase tracking-widest">{item}</span>
                                        <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="lg:col-span-1">
                        <h4 className="text-sm font-black mb-8 uppercase tracking-[0.3em] text-primary">Contact</h4>
                        <ul className="space-y-6">
                            <li className="flex items-start gap-4 group">
                                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:border-primary transition-all shadow-lg">
                                    <MapPin className="text-primary group-hover:text-white" size={18} />
                                </div>
                                <span className="text-white/50 font-medium text-xs leading-relaxed max-w-[200px]">418, Dream Square, Akhbarnagar, Ahmedabad, Gujarat.</span>
                            </li>
                            <li className="flex items-center gap-4 group cursor-pointer">
                                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:border-primary transition-all shadow-lg">
                                    <Phone className="text-primary group-hover:text-white" size={18} />
                                </div>
                                <span className="text-white/50 font-black text-xs tracking-wider">+91 98257 00833</span>
                            </li>
                            <li className="flex items-center gap-4 group cursor-pointer overflow-hidden">
                                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:border-primary transition-all shadow-lg">
                                    <Mail className="text-primary group-hover:text-white" size={18} />
                                </div>
                                <span className="text-white/50 font-black text-xs truncate">info@onlinerannutsav.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-sm font-black mb-8 uppercase tracking-[0.3em] text-primary">Legacy</h4>
                        <p className="text-white/30 mb-6 font-black uppercase tracking-widest text-[9px] italic">&quot;Kutch Nahi Dekha Toh Kuch Nahi Dekha&quot;</p>
                        <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                            <h5 className="font-black text-white/60 mb-3 text-[10px] uppercase tracking-widest">Exclusive Offers</h5>
                            <form className="relative">
                                <input
                                    type="email"
                                    placeholder="email@address.com"
                                    className="w-full bg-white/10 border-transparent rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-white/20 text-[11px] font-bold"
                                />
                                <button className="absolute right-1.5 top-1.5 bottom-1.5 bg-primary text-white px-4 rounded-lg hover:bg-gold transition-all shadow-xl active:scale-95">
                                    <Send size={14} />
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-white/30 font-black text-[9px] uppercase tracking-[0.3em]">&copy; 2024-2025 Online Rann Utsav. All Rights Reserved.</p>
                    <div className="flex gap-8 text-[9px] font-black uppercase tracking-[0.3em]">
                        <Link href="#" className="text-white/30 hover:text-white transition-all">Privacy</Link>
                        <Link href="#" className="text-white/30 hover:text-white transition-all">Refunds</Link>
                        <Link href="#" className="text-white/30 hover:text-white transition-all">T&C</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

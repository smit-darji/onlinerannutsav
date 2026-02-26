"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Packages from "@/components/Packages";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Star, User } from "lucide-react";
import Link from "next/link";
import ImageWithFallback from "@/components/ImageWithFallback";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <Hero />

      {/* Intro Section */}
      <section id="about" className="py-20 lg:py-28 bg-background relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -mr-64 -mt-64 pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative h-[400px] lg:h-[500px] rounded-[3rem] overflow-hidden shadow-2xl border-2 border-foreground/5 group"
            >
              <ImageWithFallback
                src="/images/dholavira-road.png"
                alt="Magic of Dholavira"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/10 opacity-40 mix-blend-multiply group-hover:opacity-0 transition-opacity" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-4 mb-4">
                <span className="w-10 h-1 bg-primary rounded-full" />
                <span className="text-primary font-black uppercase tracking-[0.3em] text-[10px]">Vibrant Kutch</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black mb-8 text-foreground leading-[1.1] uppercase tracking-tight">
                Witness the <br /><span className="text-primary italic">Great Rann</span> Glory
              </h2>
              <p className="text-base lg:text-lg text-foreground/60 leading-relaxed mb-6 font-medium italic border-l-4 border-primary/20 pl-6">
                The Rann of Kutch is a massive area of salt marshes that span the border between India and Pakistan. During the Rann Utsav, this white salt desert turns into a vibrant celebration of culture.
              </p>
              <p className="text-base lg:text-lg text-foreground/40 leading-relaxed mb-10 font-medium">
                Experience the three-month celebration that attracts travelers from all across the globe. Witness the desert come alive with folk music and dance.
              </p>
              <div className="grid grid-cols-2 gap-8 p-8 bg-foreground/[0.03] rounded-[2rem] border-2 border-foreground/5 shadow-xl">
                <div>
                  <h4 className="text-3xl lg:text-4xl font-black text-primary mb-1">5 Lac+</h4>
                  <p className="text-foreground/40 font-black uppercase tracking-widest text-[8px]">Annual Visitors</p>
                </div>
                <div>
                  <h4 className="text-3xl lg:text-4xl font-black text-primary mb-1">100+</h4>
                  <p className="text-foreground/40 font-black uppercase tracking-widest text-[8px]">Daily Attractions</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Packages />
      <Features />

      {/* Testimonials */}
      <section className="py-20 lg:py-28 bg-foreground/[0.03] overflow-hidden relative border-y border-foreground/5">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] -mr-64 -mt-64 pointer-events-none" />
        <div className="container mx-auto px-4 text-center mb-16 relative z-10">
          <h4 className="text-primary font-black uppercase tracking-[0.3em] text-[10px] mb-4">Traveler Tales</h4>
          <h2 className="text-4xl md:text-5xl font-black text-foreground leading-none uppercase tracking-tight">What Our <br /><span className="text-primary italic">Guests</span> Say</h2>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <motion.div key={i} whileHover={{ y: -10 }} className="bg-background p-8 lg:p-10 rounded-[2.5rem] shadow-2xl border-2 border-foreground/5 hover:border-primary/30 transition-all group overflow-hidden">
                <div className="flex gap-1 text-primary mb-6 group-hover:scale-110 transition-transform">
                  {[1, 2, 3, 4, 5].map(s => <Star key={s} size={14} fill="currentColor" />)}
                </div>
                <p className="text-base lg:text-lg text-foreground/60 mb-8 italic leading-relaxed font-semibold">
                  &quot;The most magical experience of my life. The white desert at night is something everyone should see at least once. Expertly organized!&quot;
                </p>
                <div className="flex items-center gap-4 border-t-2 border-foreground/5 pt-6">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shadow-lg shadow-primary/5">
                    <User size={20} />
                  </div>
                  <div className="text-left">
                    <h5 className="font-black text-lg text-foreground uppercase tracking-tight">Rahul Sharma</h5>
                    <p className="text-[10px] font-black text-primary uppercase tracking-widest italic opacity-60">Verified Traveler</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4">
          <div className="bg-[#001828] p-10 md:p-16 lg:p-24 rounded-[3rem] lg:rounded-[4rem] text-white shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] relative overflow-hidden text-center border-b-8 border-primary">
            <div className="absolute top-0 right-0 w-full h-full bg-primary/10 blur-[150px] pointer-events-none opacity-50" />
            <div className="relative z-10 max-w-4xl mx-auto">
              <h4 className="text-primary font-black uppercase tracking-[0.4em] text-[10px] mb-6">Limited Availability for 2026</h4>
              <h2 className="text-4xl md:text-6xl font-black mb-8 leading-none uppercase tracking-tight">Ready for the <br /><span className="text-primary italic">White Magic?</span></h2>
              <p className="text-lg text-white/50 mb-10 font-medium leading-relaxed max-w-2xl mx-auto italic">
                Join 5 Lac+ legends who have experienced the magic. Book your luxury stay today and witness the great Rann of Kutch like never before.
              </p>
              <div className="flex flex-wrap justify-center gap-4 md:gap-6">
                <button className="bg-primary hover:bg-[#b07e32] text-white px-8 py-4 rounded-xl font-black text-base hover:scale-105 active:scale-95 transition-all shadow-xl shadow-primary/30 uppercase tracking-widest">
                  Secure Your Tent
                </button>
                <Link href="/contact" className="bg-white/5 border-2 border-white/20 hover:bg-white/10 text-white px-8 py-4 rounded-xl font-black text-base hover:scale-105 transition-all uppercase tracking-widest">
                  Talk to Expert
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Calendar, User, ArrowRight } from "lucide-react";

const posts = [
    { id: 1, title: "Top 10 Things to Do in Rann Utsav", date: "Oct 12, 2024", author: "Admin", img: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=80&w=800" },
    { id: 2, title: "How to Plan Your First Trip to Kutch", date: "Nov 05, 2024", author: "Traveler", img: "https://images.unsplash.com/photo-1590487988339-4db8867a686b?auto=format&fit=crop&q=80&w=800" },
    { id: 3, title: "Exploring the Local Cuisine of Gujarat", date: "Dec 01, 2024", author: "Chef", img: "https://images.unsplash.com/photo-1502404790914-7c98a7026517?auto=format&fit=crop&q=80&w=800" },
];

const BlogPage = () => {
    return (
        <main className="min-h-screen bg-background">
            <Navbar />

            <section className="pt-40 pb-24">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-20">
                        <motion.h1
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-5xl md:text-7xl font-black mb-6"
                        >
                            Travel <span className="text-primary">Blog</span>
                        </motion.h1>
                        <p className="text-gray-500 max-w-2xl mx-auto text-lg underline underline-offset-8 decoration-primary/30">Insights, stories, and tips from the white desert.</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
                        {posts.map((post) => (
                            <motion.article
                                key={post.id}
                                whileHover={{ y: -10 }}
                                className="group cursor-pointer"
                            >
                                <div className="relative h-64 rounded-[2.5rem] overflow-hidden mb-6 shadow-xl">
                                    <img src={post.img} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                    <div className="absolute top-6 left-6 bg-primary text-white text-sm font-bold px-4 py-1.5 rounded-full">
                                        Travel
                                    </div>
                                </div>
                                <div className="flex items-center gap-6 text-sm text-gray-400 mb-4">
                                    <span className="flex items-center gap-1"><Calendar size={14} /> {post.date}</span>
                                    <span className="flex items-center gap-1"><User size={14} /> {post.author}</span>
                                </div>
                                <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors leading-tight">
                                    {post.title}
                                </h3>
                                <p className="text-gray-500 mb-6 line-clamp-2">
                                    Learn about the hidden gems and local secrets of the Rann of Kutch that most tourists miss...
                                </p>
                                <div className="flex items-center gap-2 font-bold text-primary group-hover:gap-4 transition-all">
                                    Read More <ArrowRight size={18} />
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
};

export default BlogPage;

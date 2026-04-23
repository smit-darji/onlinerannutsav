"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu as MenuIcon, X as XIcon, Phone as PhoneIcon, Mail as MailIcon, ChevronDown as ChevronDownIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const pathname = usePathname();
    const isHome = pathname === "/";

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "About Us", href: "/about" },
        { name: "Accommodation", href: "/accommodation" },
        {
            name: "Packages",
            href: "/packages",
            dropdown: [
                { name: "1 Night / 2 Days", href: "/packages/1n-2d" },
                { name: "2 Nights / 3 Days", href: "/packages/2n-3d" },
                { name: "3 Nights / 4 Days", href: "/packages/3n-4d" },
                { name: "Special Dates", href: "/packages/special-dates" },
            ]
        },
        { name: "Things to Do", href: "/things-to-do" },
        { name: "Gallery", href: "/gallery" },
        { name: "Gujarat Tours", href: "/gujarat-tours" },
        { name: "Contact Us", href: "/contact" },
    ];

    const getTextColor = () => {
        if (scrolled) return "text-[#001828] dark:text-[#f0f4f8]";
        if (isHome) return "text-white";
        return "text-[#001828] dark:text-[#f0f4f8]";
    };

    const getIconColor = () => {
        if (scrolled || !isHome) return "text-primary";
        return "text-white/80";
    };

    const getTopBarTextColor = () => {
        if (scrolled || !isHome) return "text-[#001828]/60 dark:text-white/40";
        return "text-white/80";
    };

    return (
        <nav
            className={`fixed top-0 w-full z-[100] transition-all duration-300 ${scrolled
                ? "bg-white dark:bg-[#000c14] shadow-2xl py-2 border-b-2 border-primary/20"
                : isHome
                    ? "bg-transparent py-4 lg:py-5"
                    : "bg-white dark:bg-[#000c14] py-2.5 border-b border-primary/10"
                }`}
        >
            {/* Top Bar - Slightly smaller */}
            <div className={`hidden md:flex border-b pb-1.5 mb-1.5 container mx-auto px-4 justify-between text-[10px] font-black tracking-[0.25em] transition-all ${scrolled || !isHome ? "border-primary/5" : "border-white/10"
                }`}>
                <div className="flex items-center gap-8">
                    <span className={`flex items-center gap-2 transition-colors ${getTopBarTextColor()}`}>
                        <PhoneIcon size={10} className={getIconColor()} /> +91 98257 00833
                    </span>
                    <span className={`flex items-center gap-2 transition-colors ${getTopBarTextColor()}`}>
                        <MailIcon size={10} className={getIconColor()} /> info@onlinerannutsav.com
                    </span>
                </div>
                <div className={`flex items-center gap-2 ${getTopBarTextColor()}`}>
                    <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
                    OFFICIAL BOOKING PARTNER
                </div>
            </div>

            <div className="container mx-auto px-4 flex justify-between items-center relative">
                <Link href="/" className="relative h-10 w-44 lg:h-12 lg:w-52 shrink-0">
                    <img
                        src="/rannlogo2022-100h.png"
                        alt="Rann Utsav Logo"
                        className={`h-full w-auto object-contain transition-all duration-500 ${scrolled || !isHome ? "brightness-100" : "brightness-0 invert opacity-100"
                            }`}
                    />
                </Link>

                {/* Desktop Menu - Fine tuned padding */}
                <div className="hidden lg:flex items-center gap-0.5 xl:gap-1">
                    {navLinks.map((link) => (
                        <div
                            key={link.name}
                            className="relative group px-2 xl:px-2.5"
                            onMouseEnter={() => setActiveDropdown(link.name)}
                            onMouseLeave={() => setActiveDropdown(null)}
                        >
                            {link.dropdown ? (
                                <div className="flex items-center gap-1 cursor-pointer py-2.5 group">
                                    <Link
                                        href={link.href}
                                        className={`text-[11px] xl:text-[12px] font-black uppercase tracking-tight transition-all hover:text-primary ${getTextColor()}`}
                                    >
                                        {link.name}
                                    </Link>
                                    <ChevronDownIcon size={12} className={`transition-transform duration-300 group-hover:rotate-180 ${getIconColor()}`} />
                                </div>
                            ) : (
                                <Link
                                    href={link.href}
                                    className={`text-[11px] xl:text-[12px] font-black uppercase tracking-tight py-2.5 transition-all hover:text-primary relative group ${getTextColor()}`}
                                >
                                    {link.name}
                                    <span className={`absolute bottom-0 left-0 h-0.5 bg-primary transition-all duration-300 ${pathname === link.href ? "w-full" : "w-0 group-hover:w-full"
                                        }`} />
                                </Link>
                            )}

                            <AnimatePresence>
                                {link.dropdown && activeDropdown === link.name && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 5, scale: 0.98 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 5, scale: 0.98 }}
                                        className="absolute top-full left-0 w-60 bg-white dark:bg-[#000c14] shadow-2xl rounded-xl py-3 flex flex-col gap-0.5 z-[110] border-2 border-primary/10 mt-1"
                                    >
                                        {link.dropdown.map((sub) => (
                                            <Link
                                                key={sub.name}
                                                href={sub.href}
                                                className="px-5 py-2 text-[12px] font-black hover:bg-primary/10 hover:text-primary transition-all text-[#001828] dark:text-white/80"
                                                onClick={() => setActiveDropdown(null)}
                                            >
                                                {sub.name}
                                            </Link>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}

                    <div className="ml-3 flex items-center gap-3">
                        <ThemeToggle />
                        <Link
                            href="/contact"
                            className="bg-[#001828] dark:bg-primary text-white px-5 py-3 rounded-lg font-black text-[10px] uppercase tracking-widest hover:bg-gold hover:scale-105 active:scale-95 transition-all shadow-xl shadow-primary/20"
                        >
                            Book Now
                        </Link>
                    </div>
                </div>

                {/* Mobile Controls */}
                <div className="lg:hidden flex items-center gap-3">
                    <ThemeToggle />
                    <button
                        className={`p-2.5 rounded-lg transition-all shadow-lg active:scale-90 ${scrolled || !isHome
                            ? "bg-[#001828] text-white"
                            : "bg-white/20 text-white backdrop-blur-md border border-white/30"
                            }`}
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <XIcon size={20} /> : <MenuIcon size={20} />}
                    </button>
                </div>
            </div>

            {/* Mobile Drawer */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-[#001828]/80 backdrop-blur-md z-[110]"
                            onClick={() => setIsOpen(false)}
                        />
                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", damping: 30, stiffness: 300 }}
                            className="fixed top-0 right-0 bottom-0 w-[75%] max-w-sm z-[120] bg-white dark:bg-[#000c14] flex flex-col shadow-2xl"
                        >
                            <div className="flex justify-between items-center p-5 border-b border-primary/5">
                                <img src="/rannlogo2022-100h.png" alt="Logo" className="h-8 w-auto" />
                                <button
                                    className="p-2.5 bg-primary/10 rounded-lg text-primary"
                                    onClick={() => setIsOpen(false)}
                                >
                                    <XIcon size={18} />
                                </button>
                            </div>

                            <div className="flex flex-col p-6 gap-5 overflow-y-auto flex-grow">
                                {navLinks.map((link) => (
                                    <div key={link.name}>
                                        <div className="flex justify-between items-center">
                                            <Link
                                                href={link.href}
                                                className="text-xl font-black text-foreground dark:text-white hover:text-primary transition-colors uppercase tracking-tight"
                                                onClick={() => !link.dropdown && setIsOpen(false)}
                                            >
                                                {link.name}
                                            </Link>
                                            {link.dropdown && <ChevronDownIcon size={16} className="text-primary" />}
                                        </div>
                                        {link.dropdown && (
                                            <div className="mt-3 flex flex-col gap-3 pl-4 border-l border-primary/20">
                                                {link.dropdown.map(sub => (
                                                    <Link
                                                        key={sub.name}
                                                        href={sub.href}
                                                        className="text-foreground/50 dark:text-white/40 font-black text-base hover:text-primary transition-all uppercase tracking-tight"
                                                        onClick={() => setIsOpen(false)}
                                                    >
                                                        {sub.name}
                                                    </Link>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>

                            <div className="p-6 border-t border-primary/5">
                                <Link
                                    href="/contact"
                                    className="w-full bg-[#001828] dark:bg-primary text-white py-4 rounded-xl font-black text-base uppercase tracking-widest shadow-2xl text-center block"
                                    onClick={() => setIsOpen(false)}
                                >
                                    Book Now
                                </Link>
                                <div className="mt-6 flex justify-center gap-6 text-[#001828]/20 dark:text-white/20">
                                    <PhoneIcon size={20} />
                                    <MailIcon size={20} />
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;

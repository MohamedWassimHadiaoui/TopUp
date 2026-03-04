'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Gamepad2, Tv, Cpu, ShoppingBag, Home, User, LogIn } from 'lucide-react';
import { useAuth } from '@/components/auth/auth-provider';

const navLinks = [
    { href: '/', label: 'Accueil', icon: Home },
    { href: '/catalog', label: 'Catalogue', icon: ShoppingBag },
    { href: '/gaming', label: 'Gaming', icon: Gamepad2 },
    { href: '/streaming', label: 'Streaming', icon: Tv },
    { href: '/tech', label: 'Tech', icon: Cpu },
];

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const { user, loading } = useAuth();

    return (
        <>
            <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
                <div className="max-w-7xl mx-auto px-4 sm:px-6">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-3 group">
                            <Image
                                src="/brand/topuptn-logo.png"
                                alt="TOPUP TN"
                                width={36}
                                height={36}
                                className="rounded-lg"
                            />
                            <span className="font-bold text-lg tracking-wide">
                                <span className="gradient-text">TOPUP</span>{' '}
                                <span className="text-white">TN</span>
                            </span>
                        </Link>

                        {/* Desktop Nav */}
                        <div className="hidden md:flex items-center gap-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-muted-foreground hover:text-white hover:bg-white/5 transition-all duration-200"
                                >
                                    <link.icon className="w-4 h-4" />
                                    {link.label}
                                </Link>
                            ))}

                            {/* Auth button */}
                            {!loading && (
                                <div className="ml-2 pl-2 border-l border-white/10">
                                    {user ? (
                                        <Link
                                            href={user.role === 'admin' ? '/admin' : '/account'}
                                            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-neon-cyan/10 text-neon-cyan hover:bg-neon-cyan/15 transition-all duration-200"
                                        >
                                            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center text-white text-[10px] font-bold">
                                                {user.name.charAt(0).toUpperCase()}
                                            </div>
                                            {user.name.split(' ')[0]}
                                        </Link>
                                    ) : (
                                        <Link
                                            href="/login"
                                            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-muted-foreground hover:text-white hover:bg-white/5 transition-all duration-200"
                                        >
                                            <LogIn className="w-4 h-4" />
                                            Connexion
                                        </Link>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Mobile Toggle */}
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="md:hidden p-2 rounded-lg hover:bg-white/5 transition-colors relative z-50"
                            aria-label="Menu"
                        >
                            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu — full-screen overlay */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        {/* Backdrop overlay */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm md:hidden"
                            onClick={() => setIsOpen(false)}
                        />
                        {/* Menu panel */}
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.25, ease: 'easeOut' }}
                            className="fixed top-16 left-0 right-0 z-40 bg-[#0d0d1a]/95 backdrop-blur-xl border-b border-white/5 md:hidden"
                        >
                            <div className="px-4 py-4 space-y-1">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setIsOpen(false)}
                                        className="flex items-center gap-3 px-4 py-4 rounded-xl text-white hover:bg-white/5 transition-all duration-200 text-base"
                                    >
                                        <link.icon className="w-5 h-5 text-neon-cyan" />
                                        {link.label}
                                    </Link>
                                ))}

                                {/* Mobile auth link */}
                                <div className="border-t border-white/5 pt-2 mt-2">
                                    {user ? (
                                        <Link
                                            href={user.role === 'admin' ? '/admin' : '/account'}
                                            onClick={() => setIsOpen(false)}
                                            className="flex items-center gap-3 px-4 py-4 rounded-xl text-white hover:bg-white/5 transition-all duration-200 text-base"
                                        >
                                            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center text-white text-[10px] font-bold">
                                                {user.name.charAt(0).toUpperCase()}
                                            </div>
                                            Mon compte
                                        </Link>
                                    ) : (
                                        <Link
                                            href="/login"
                                            onClick={() => setIsOpen(false)}
                                            className="flex items-center gap-3 px-4 py-4 rounded-xl text-white hover:bg-white/5 transition-all duration-200 text-base"
                                        >
                                            <LogIn className="w-5 h-5 text-neon-cyan" />
                                            Connexion
                                        </Link>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}

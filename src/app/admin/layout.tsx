'use client';

import { useState, useEffect, createContext, useContext } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/components/auth/auth-provider';
import {
    LogOut,
    LayoutDashboard,
    ShoppingCart,
    Package,
    Menu,
    X,
    Loader2,
    ChevronLeft,
    ShieldAlert,
} from 'lucide-react';

/* Auth context so child pages can access the token */
const AdminAuthContext = createContext<{ isAdmin: boolean }>({ isAdmin: false });
export function useAdminAuth() {
    return useContext(AdminAuthContext);
}

const sidebarLinks = [
    { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/orders', label: 'Commandes', icon: ShoppingCart },
    { href: '/admin/products', label: 'Produits', icon: Package },
];

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const router = useRouter();
    const { user, loading, logout } = useAuth();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    // Redirect non-admins
    useEffect(() => {
        if (!loading && (!user || user.role !== 'admin')) {
            router.push('/login');
        }
    }, [user, loading, router]);

    const handleLogout = async () => {
        await logout();
        router.push('/');
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#0a0a14]">
                <Loader2 className="w-8 h-8 animate-spin text-neon-cyan" />
            </div>
        );
    }

    if (!user || user.role !== 'admin') {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#0a0a14] px-4">
                <div className="glass rounded-2xl p-8 text-center max-w-sm">
                    <div className="inline-flex p-4 rounded-full bg-red-400/10 text-red-400 mb-4">
                        <ShieldAlert className="w-8 h-8" />
                    </div>
                    <h1 className="text-xl font-bold text-white mb-2">Accès refusé</h1>
                    <p className="text-muted-foreground text-sm mb-4">
                        Cette section est réservée aux administrateurs.
                    </p>
                    <Link
                        href="/login"
                        className="text-neon-cyan hover:underline text-sm"
                    >
                        Se connecter
                    </Link>
                </div>
            </div>
        );
    }

    /* AUTHENTICATED ADMIN LAYOUT */
    return (
        <AdminAuthContext.Provider value={{ isAdmin: true }}>
            <div className="min-h-screen bg-[#0a0a14] flex">
                {/* SIDEBAR — Desktop */}
                <aside className="hidden lg:flex flex-col w-64 border-r border-white/5 bg-[#0d0d1a]/80 fixed inset-y-0 left-0 z-30">
                    {/* Brand */}
                    <div className="h-16 flex items-center px-6 border-b border-white/5">
                        <span className="font-bold text-lg tracking-wide">
                            <span className="gradient-text">DINAR</span>{' '}
                            <span className="text-white">HUB</span>
                        </span>
                        <span className="ml-2 text-xs text-muted-foreground bg-white/5 px-2 py-0.5 rounded-md">
                            Admin
                        </span>
                    </div>

                    {/* Nav links */}
                    <nav className="flex-1 px-3 py-4 space-y-1">
                        {sidebarLinks.map((link) => {
                            const isActive =
                                pathname === link.href ||
                                (link.href !== '/admin' && pathname.startsWith(link.href));
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${isActive
                                            ? 'bg-neon-cyan/10 text-neon-cyan'
                                            : 'text-muted-foreground hover:text-white hover:bg-white/5'
                                        }`}
                                >
                                    <link.icon className="w-5 h-5" />
                                    {link.label}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Bottom */}
                    <div className="px-3 py-4 border-t border-white/5 space-y-2">
                        <Link
                            href="/"
                            className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-muted-foreground hover:text-white hover:bg-white/5 transition-all"
                        >
                            <ChevronLeft className="w-4 h-4" />
                            Voir le site
                        </Link>
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-red-400 hover:text-red-300 hover:bg-red-400/5 transition-all w-full cursor-pointer"
                        >
                            <LogOut className="w-4 h-4" />
                            Déconnexion
                        </button>
                    </div>
                </aside>

                {/* MOBILE: Top bar + drawer */}
                <div className="lg:hidden fixed top-0 left-0 right-0 z-40 h-14 bg-[#0d0d1a]/95 backdrop-blur-xl border-b border-white/5 flex items-center px-4 justify-between">
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setSidebarOpen(true)}
                            className="p-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
                        >
                            <Menu className="w-5 h-5" />
                        </button>
                        <span className="font-bold text-sm">
                            <span className="gradient-text">DINAR</span>{' '}
                            <span className="text-white">HUB</span>
                        </span>
                        <span className="text-[10px] text-muted-foreground bg-white/5 px-1.5 py-0.5 rounded">
                            Admin
                        </span>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="p-2 rounded-lg text-red-400 hover:bg-red-400/5 transition-colors cursor-pointer"
                    >
                        <LogOut className="w-4 h-4" />
                    </button>
                </div>

                {/* Mobile sidebar drawer */}
                <AnimatePresence>
                    {sidebarOpen && (
                        <>
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="fixed inset-0 z-50 bg-black/80 lg:hidden"
                                onClick={() => setSidebarOpen(false)}
                            />
                            <motion.aside
                                initial={{ x: -280 }}
                                animate={{ x: 0 }}
                                exit={{ x: -280 }}
                                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                                className="fixed inset-y-0 left-0 z-50 w-64 bg-[#0d0d1a] border-r border-white/5 lg:hidden"
                            >
                                <div className="h-14 flex items-center justify-between px-4 border-b border-white/5">
                                    <span className="font-bold text-sm">
                                        <span className="gradient-text">DINAR</span>{' '}
                                        <span className="text-white">HUB</span>
                                    </span>
                                    <button
                                        onClick={() => setSidebarOpen(false)}
                                        className="p-2 rounded-lg hover:bg-white/5 cursor-pointer"
                                    >
                                        <X className="w-5 h-5" />
                                    </button>
                                </div>
                                <nav className="px-3 py-4 space-y-1">
                                    {sidebarLinks.map((link) => {
                                        const isActive =
                                            pathname === link.href ||
                                            (link.href !== '/admin' && pathname.startsWith(link.href));
                                        return (
                                            <Link
                                                key={link.href}
                                                href={link.href}
                                                onClick={() => setSidebarOpen(false)}
                                                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${isActive
                                                        ? 'bg-neon-cyan/10 text-neon-cyan'
                                                        : 'text-muted-foreground hover:text-white hover:bg-white/5'
                                                    }`}
                                            >
                                                <link.icon className="w-5 h-5" />
                                                {link.label}
                                            </Link>
                                        );
                                    })}
                                </nav>
                                <div className="absolute bottom-0 left-0 right-0 px-3 py-4 border-t border-white/5">
                                    <Link
                                        href="/"
                                        className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-muted-foreground hover:text-white hover:bg-white/5 transition-all"
                                    >
                                        <ChevronLeft className="w-4 h-4" />
                                        Voir le site
                                    </Link>
                                </div>
                            </motion.aside>
                        </>
                    )}
                </AnimatePresence>

                {/* MAIN CONTENT */}
                <main className="flex-1 lg:ml-64 pt-14 lg:pt-0">
                    <div className="p-4 sm:p-6 lg:p-8">{children}</div>
                </main>
            </div>
        </AdminAuthContext.Provider>
    );
}

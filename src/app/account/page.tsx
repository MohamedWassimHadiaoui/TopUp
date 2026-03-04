'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useAuth } from '@/components/auth/auth-provider';
import { useToast } from '@/components/ui/toast';
import { Order, OrderStatus } from '@/types';
import { Badge } from '@/components/ui/badge';
import { GlowButton } from '@/components/ui/glow-button';
import {
    User,
    Mail,
    Phone,
    ShoppingCart,
    Clock,
    CheckCircle2,
    Package,
    XCircle,
    LogOut,
    Loader2,
    ArrowRight,
} from 'lucide-react';

const statusConfig: Record<
    OrderStatus,
    { label: string; color: string; bg: string; icon: typeof Clock; step: number }
> = {
    PENDING_PAYMENT: { label: 'En attente', color: 'text-yellow-400', bg: 'bg-yellow-400/10', icon: Clock, step: 1 },
    PAID: { label: 'Payé', color: 'text-green-400', bg: 'bg-green-400/10', icon: CheckCircle2, step: 2 },
    DELIVERED: { label: 'Livré', color: 'text-neon-cyan', bg: 'bg-neon-cyan/10', icon: Package, step: 3 },
    CANCELLED: { label: 'Annulé', color: 'text-red-400', bg: 'bg-red-400/10', icon: XCircle, step: 0 },
};

const timelineSteps = [
    { label: 'En attente', key: 'PENDING_PAYMENT' },
    { label: 'Payé', key: 'PAID' },
    { label: 'Livré', key: 'DELIVERED' },
];

function OrderTimeline({ status }: { status: OrderStatus }) {
    if (status === 'CANCELLED') {
        return (
            <div className="flex items-center gap-2 text-red-400 text-xs mt-2">
                <XCircle className="w-3.5 h-3.5" />
                <span>Commande annulée</span>
            </div>
        );
    }

    const currentStep = statusConfig[status].step;

    return (
        <div className="flex items-center gap-1 mt-3">
            {timelineSteps.map((step, i) => {
                const isActive = i + 1 <= currentStep;
                const isCurrent = i + 1 === currentStep;
                return (
                    <div key={step.key} className="flex items-center gap-1 flex-1">
                        <div className="flex flex-col items-center flex-1">
                            <div
                                className={`w-full h-1.5 rounded-full transition-all duration-500 ${isActive
                                        ? isCurrent
                                            ? 'bg-gradient-to-r from-neon-cyan to-neon-purple animate-pulse'
                                            : 'bg-neon-cyan'
                                        : 'bg-white/10'
                                    }`}
                            />
                            <span className={`text-[9px] mt-1 ${isActive ? 'text-white' : 'text-muted-foreground'}`}>
                                {step.label}
                            </span>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default function AccountPage() {
    const router = useRouter();
    const { user, loading: authLoading, logout } = useAuth();
    const { toast } = useToast();
    const [orders, setOrders] = useState<Order[]>([]);
    const [loadingOrders, setLoadingOrders] = useState(true);

    useEffect(() => {
        if (!authLoading && !user) {
            router.push('/login');
        }
    }, [user, authLoading, router]);

    useEffect(() => {
        if (user) {
            fetch('/api/orders')
                .then((res) => {
                    if (res.ok) return res.json();
                    return [];
                })
                .then((data) => setOrders(Array.isArray(data) ? data.reverse() : []))
                .finally(() => setLoadingOrders(false));
        }
    }, [user]);

    const handleLogout = async () => {
        await logout();
        toast('Déconnexion réussie.', 'info');
        router.push('/');
    };

    if (authLoading) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-neon-cyan" />
            </div>
        );
    }

    if (!user) return null;

    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            {/* Profile card */}
            <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass rounded-2xl p-6 sm:p-8 mb-8"
            >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center text-white text-xl font-bold">
                            {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <h1 className="text-xl sm:text-2xl font-bold text-white">{user.name}</h1>
                            <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1">
                                    <Mail className="w-3.5 h-3.5" />
                                    {user.email}
                                </span>
                                <span className="flex items-center gap-1">
                                    <Phone className="w-3.5 h-3.5" />
                                    {user.whatsapp}
                                </span>
                            </div>
                        </div>
                    </div>
                    <GlowButton variant="secondary" size="sm" onClick={handleLogout}>
                        <LogOut className="w-4 h-4" />
                        Déconnexion
                    </GlowButton>
                </div>
            </motion.div>

            {/* Orders */}
            <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
            >
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                        <ShoppingCart className="w-5 h-5 text-neon-cyan" />
                        Mes commandes
                    </h2>
                    <Link href="/catalog">
                        <GlowButton variant="outline" size="sm">
                            Commander
                            <ArrowRight className="w-4 h-4" />
                        </GlowButton>
                    </Link>
                </div>

                {loadingOrders ? (
                    <div className="glass rounded-xl p-12 text-center">
                        <Loader2 className="w-6 h-6 animate-spin text-neon-cyan mx-auto" />
                    </div>
                ) : orders.length === 0 ? (
                    <div className="glass rounded-xl p-12 text-center">
                        <ShoppingCart className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                        <p className="text-muted-foreground mb-4">Aucune commande pour le moment.</p>
                        <Link href="/catalog">
                            <GlowButton size="sm">
                                Explorer le catalogue
                                <ArrowRight className="w-4 h-4" />
                            </GlowButton>
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {orders.map((order, i) => {
                            const status = statusConfig[order.status];
                            const StatusIcon = status.icon;
                            return (
                                <motion.div
                                    key={order.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                    className="glass rounded-xl p-4"
                                >
                                    <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-1 flex-wrap">
                                                <span className="font-mono text-sm text-white font-medium">
                                                    {order.id}
                                                </span>
                                                <Badge className={`${status.bg} ${status.color} border-0 text-[10px]`}>
                                                    <StatusIcon className="w-3 h-3 mr-1" />
                                                    {status.label}
                                                </Badge>
                                            </div>
                                            <p className="text-sm text-muted-foreground">{order.productName}</p>
                                        </div>
                                        <div className="text-right flex-shrink-0">
                                            <p className="text-sm font-semibold text-white">{order.priceTND} TND</p>
                                            <p className="text-[10px] text-muted-foreground">
                                                {new Date(order.createdAt).toLocaleDateString('fr-TN')}
                                            </p>
                                        </div>
                                    </div>
                                    {/* Order timeline */}
                                    <OrderTimeline status={order.status} />
                                </motion.div>
                            );
                        })}
                    </div>
                )}
            </motion.div>
        </div>
    );
}

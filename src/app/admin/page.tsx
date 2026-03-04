'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Order, OrderStatus } from '@/types';
import { Badge } from '@/components/ui/badge';
import {
    ShoppingCart,
    Clock,
    CheckCircle2,
    Package,
    XCircle,
    ArrowRight,
    Loader2,
    TrendingUp,
    BarChart3,
} from 'lucide-react';

const statusConfig: Record<
    OrderStatus,
    { label: string; color: string; bg: string; icon: typeof Clock }
> = {
    PENDING_PAYMENT: { label: 'En attente', color: 'text-yellow-400', bg: 'bg-yellow-400/10', icon: Clock },
    PAID: { label: 'Payé', color: 'text-green-400', bg: 'bg-green-400/10', icon: CheckCircle2 },
    DELIVERED: { label: 'Livré', color: 'text-neon-cyan', bg: 'bg-neon-cyan/10', icon: Package },
    CANCELLED: { label: 'Annulé', color: 'text-red-400', bg: 'bg-red-400/10', icon: XCircle },
};

interface Stats {
    totalOrders: number;
    totalRevenue: number;
    pendingCount: number;
    paidCount: number;
    deliveredCount: number;
    cancelledCount: number;
    recentOrders: Order[];
    dailyRevenue: { date: string; total: number }[];
}

export default function AdminDashboard() {
    const [stats, setStats] = useState<Stats | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/stats')
            .then((res) => res.json())
            .then(setStats)
            .finally(() => setLoading(false));
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[50vh]">
                <Loader2 className="w-8 h-8 animate-spin text-neon-cyan" />
            </div>
        );
    }

    if (!stats) return null;

    const statCards = [
        {
            label: 'Total commandes',
            value: stats.totalOrders,
            icon: ShoppingCart,
            color: 'text-neon-cyan',
            bg: 'bg-neon-cyan/10',
        },
        {
            label: 'Revenu total',
            value: `${stats.totalRevenue} TND`,
            icon: TrendingUp,
            color: 'text-green-400',
            bg: 'bg-green-400/10',
        },
        {
            label: 'En attente',
            value: stats.pendingCount,
            icon: Clock,
            color: 'text-yellow-400',
            bg: 'bg-yellow-400/10',
        },
        {
            label: 'Livrées',
            value: stats.deliveredCount,
            icon: Package,
            color: 'text-neon-purple',
            bg: 'bg-neon-purple/10',
        },
    ];

    // Revenue chart
    const dailyRevenue = stats.dailyRevenue || [];
    const maxRevenue = Math.max(...dailyRevenue.map((d) => d.total), 1);

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1">Dashboard</h1>
                <p className="text-muted-foreground text-sm">Vue d&apos;ensemble de votre activité</p>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {statCards.map((stat, i) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="glass rounded-xl p-4 sm:p-5"
                    >
                        <div className="flex items-center justify-between mb-3">
                            <span className="text-xs text-muted-foreground">{stat.label}</span>
                            <div className={`p-2 rounded-lg ${stat.bg}`}>
                                <stat.icon className={`w-4 h-4 ${stat.color}`} />
                            </div>
                        </div>
                        <p className={`text-xl sm:text-2xl font-bold ${stat.color}`}>
                            {stat.value}
                        </p>
                    </motion.div>
                ))}
            </div>

            {/* Revenue Chart */}
            {dailyRevenue.length > 0 && (
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="glass rounded-xl p-5 mb-8"
                >
                    <div className="flex items-center gap-2 mb-4">
                        <BarChart3 className="w-5 h-5 text-neon-cyan" />
                        <h2 className="font-semibold text-white">Revenu (7 derniers jours)</h2>
                    </div>
                    <div className="flex items-end gap-2 h-40">
                        {dailyRevenue.map((day, i) => {
                            const height = (day.total / maxRevenue) * 100;
                            const dayLabel = new Date(day.date).toLocaleDateString('fr-TN', { weekday: 'short' });
                            return (
                                <div key={day.date} className="flex-1 flex flex-col items-center gap-1">
                                    <span className="text-[9px] text-muted-foreground">
                                        {day.total > 0 ? `${day.total}` : ''}
                                    </span>
                                    <motion.div
                                        initial={{ height: 0 }}
                                        animate={{ height: `${Math.max(height, 4)}%` }}
                                        transition={{ delay: 0.5 + i * 0.08, duration: 0.6, ease: 'easeOut' }}
                                        className={`w-full rounded-t-lg ${day.total > 0
                                                ? 'bg-gradient-to-t from-neon-cyan/40 to-neon-cyan'
                                                : 'bg-white/5'
                                            }`}
                                    />
                                    <span className="text-[10px] text-muted-foreground capitalize">{dayLabel}</span>
                                </div>
                            );
                        })}
                    </div>
                </motion.div>
            )}

            {/* Recent Orders */}
            <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="glass rounded-xl overflow-hidden"
            >
                <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
                    <h2 className="font-semibold text-white">Commandes récentes</h2>
                    <Link
                        href="/admin/orders"
                        className="flex items-center gap-1 text-xs text-neon-cyan hover:underline"
                    >
                        Voir tout
                        <ArrowRight className="w-3 h-3" />
                    </Link>
                </div>

                {stats.recentOrders.length === 0 ? (
                    <div className="p-8 text-center text-muted-foreground text-sm">
                        Aucune commande pour le moment.
                    </div>
                ) : (
                    <div className="divide-y divide-white/5">
                        {stats.recentOrders.map((order) => {
                            const status = statusConfig[order.status];
                            const StatusIcon = status.icon;
                            return (
                                <div
                                    key={order.id}
                                    className="px-5 py-3 flex items-center gap-4 hover:bg-white/[0.02] transition-colors"
                                >
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-0.5">
                                            <span className="font-mono text-sm text-white font-medium">
                                                {order.id}
                                            </span>
                                            <Badge className={`${status.bg} ${status.color} border-0 text-[10px]`}>
                                                <StatusIcon className="w-3 h-3 mr-1" />
                                                {status.label}
                                            </Badge>
                                        </div>
                                        <p className="text-xs text-muted-foreground truncate">
                                            {order.productName} — {order.customerName}
                                        </p>
                                    </div>
                                    <div className="text-right flex-shrink-0">
                                        <p className="text-sm font-semibold text-white">
                                            {order.priceTND} TND
                                        </p>
                                        <p className="text-[10px] text-muted-foreground">
                                            {new Date(order.createdAt).toLocaleDateString('fr-TN')}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </motion.div>
        </div>
    );
}

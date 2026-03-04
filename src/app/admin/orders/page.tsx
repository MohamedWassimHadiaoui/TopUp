'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Order, OrderStatus } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { GlowButton } from '@/components/ui/glow-button';
import {
    Search,
    Clock,
    CheckCircle2,
    Package,
    XCircle,
    RefreshCw,
    Loader2,
    MessageCircle,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const statusConfig: Record<
    OrderStatus,
    { label: string; color: string; bg: string; icon: typeof Clock }
> = {
    PENDING_PAYMENT: { label: 'En attente', color: 'text-yellow-400', bg: 'bg-yellow-400/10', icon: Clock },
    PAID: { label: 'Payé', color: 'text-green-400', bg: 'bg-green-400/10', icon: CheckCircle2 },
    DELIVERED: { label: 'Livré', color: 'text-neon-cyan', bg: 'bg-neon-cyan/10', icon: Package },
    CANCELLED: { label: 'Annulé', color: 'text-red-400', bg: 'bg-red-400/10', icon: XCircle },
};

const statusFlow: OrderStatus[] = ['PENDING_PAYMENT', 'PAID', 'DELIVERED'];

const statusFilters: { key: OrderStatus | 'ALL'; label: string }[] = [
    { key: 'ALL', label: 'Toutes' },
    { key: 'PENDING_PAYMENT', label: 'En attente' },
    { key: 'PAID', label: 'Payées' },
    { key: 'DELIVERED', label: 'Livrées' },
    { key: 'CANCELLED', label: 'Annulées' },
];

export default function OrdersPage() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState<string | null>(null);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState<OrderStatus | 'ALL'>('ALL');

    const fetchOrders = async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/orders');
            if (res.ok) {
                const data = await res.json();
                setOrders(data.reverse());
            }
        } catch {
            // silently fail
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const updateStatus = async (orderId: string, newStatus: OrderStatus) => {
        setUpdating(orderId);
        try {
            const res = await fetch(`/api/orders/${orderId}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus }),
            });
            if (res.ok) {
                const updated = await res.json();
                setOrders((prev) =>
                    prev.map((o) => (o.id === orderId ? updated : o))
                );
            }
        } catch {
            // silently fail
        } finally {
            setUpdating(null);
        }
    };

    const filteredOrders = orders.filter((order) => {
        const matchesStatus = statusFilter === 'ALL' || order.status === statusFilter;
        const q = search.toLowerCase();
        const matchesSearch =
            !q ||
            order.id.toLowerCase().includes(q) ||
            order.customerName.toLowerCase().includes(q) ||
            order.customerWhatsApp.includes(q) ||
            order.productName.toLowerCase().includes(q);
        return matchesStatus && matchesSearch;
    });

    return (
        <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1">Commandes</h1>
                    <p className="text-muted-foreground text-sm">
                        {orders.length} commande{orders.length !== 1 ? 's' : ''} au total
                    </p>
                </div>
                <GlowButton
                    variant="outline"
                    size="sm"
                    onClick={fetchOrders}
                    disabled={loading}
                >
                    <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                    Actualiser
                </GlowButton>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                        placeholder="Rechercher par ID, nom, WhatsApp..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="pl-10 bg-white/5 border-white/10 focus:border-neon-cyan/30 h-11"
                    />
                </div>
                <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
                    {statusFilters.map((f) => (
                        <button
                            key={f.key}
                            onClick={() => setStatusFilter(f.key)}
                            className={cn(
                                'px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all cursor-pointer min-h-[40px]',
                                statusFilter === f.key
                                    ? 'bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/20'
                                    : 'bg-white/5 text-muted-foreground hover:text-white border border-white/5'
                            )}
                        >
                            {f.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Orders list */}
            {loading ? (
                <div className="flex items-center justify-center py-20">
                    <Loader2 className="w-8 h-8 animate-spin text-neon-cyan" />
                </div>
            ) : filteredOrders.length === 0 ? (
                <div className="glass rounded-xl p-12 text-center">
                    <p className="text-muted-foreground">Aucune commande trouvée.</p>
                </div>
            ) : (
                <div className="space-y-2">
                    {filteredOrders.map((order, i) => {
                        const status = statusConfig[order.status];
                        const StatusIcon = status.icon;
                        const nextStatus = statusFlow[statusFlow.indexOf(order.status) + 1] as
                            | OrderStatus
                            | undefined;

                        return (
                            <motion.div
                                key={order.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.02 }}
                                className="glass rounded-xl p-4 flex flex-col lg:flex-row lg:items-center gap-3"
                            >
                                {/* Order info */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                                        <span className="font-mono font-semibold text-white text-sm">
                                            {order.id}
                                        </span>
                                        <Badge className={`${status.bg} ${status.color} border-0 text-[10px]`}>
                                            <StatusIcon className="w-3 h-3 mr-1" />
                                            {status.label}
                                        </Badge>
                                    </div>
                                    <p className="text-sm text-muted-foreground truncate">
                                        {order.productName} — <strong className="text-white">{order.priceTND} TND</strong>
                                    </p>
                                    <p className="text-xs text-muted-foreground mt-0.5">
                                        👤 {order.customerName} · 📱 {order.customerWhatsApp} ·{' '}
                                        {new Date(order.createdAt).toLocaleString('fr-TN')}
                                    </p>
                                </div>

                                {/* Actions */}
                                <div className="flex items-center gap-2 flex-shrink-0 flex-wrap">
                                    {/* WhatsApp link */}
                                    <a
                                        href={`https://wa.me/${order.customerWhatsApp}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <GlowButton size="sm" variant="secondary">
                                            <MessageCircle className="w-4 h-4" />
                                        </GlowButton>
                                    </a>

                                    {nextStatus && (
                                        <GlowButton
                                            size="sm"
                                            variant="outline"
                                            onClick={() => updateStatus(order.id, nextStatus)}
                                            disabled={updating === order.id}
                                        >
                                            {updating === order.id ? (
                                                <Loader2 className="w-4 h-4 animate-spin" />
                                            ) : (
                                                `→ ${statusConfig[nextStatus].label}`
                                            )}
                                        </GlowButton>
                                    )}
                                    {order.status !== 'CANCELLED' && order.status !== 'DELIVERED' && (
                                        <GlowButton
                                            size="sm"
                                            variant="secondary"
                                            onClick={() => updateStatus(order.id, 'CANCELLED')}
                                            disabled={updating === order.id}
                                        >
                                            Annuler
                                        </GlowButton>
                                    )}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Order } from '@/types';
import { GlowButton } from '@/components/ui/glow-button';
import { SectionHeader } from '@/components/ui/section-header';
import {
    Loader2,
    Clock,
    CheckCircle2,
    Package,
    XCircle,
    MessageCircle,
    ArrowLeft,
} from 'lucide-react';
import Link from 'next/link';

const statusConfig = {
    PENDING_PAYMENT: {
        icon: Clock,
        label: 'En attente de paiement',
        color: 'text-yellow-400',
        bg: 'bg-yellow-400/10',
        description: 'Veuillez effectuer le paiement et envoyer la preuve sur WhatsApp.',
    },
    PAID: {
        icon: CheckCircle2,
        label: 'Payé',
        color: 'text-green-400',
        bg: 'bg-green-400/10',
        description: 'Votre paiement a été confirmé. Nous préparons votre code.',
    },
    DELIVERED: {
        icon: Package,
        label: 'Livré',
        color: 'text-neon-cyan',
        bg: 'bg-neon-cyan/10',
        description: 'Votre code a été envoyé. Vérifiez votre WhatsApp.',
    },
    CANCELLED: {
        icon: XCircle,
        label: 'Annulé',
        color: 'text-red-400',
        bg: 'bg-red-400/10',
        description: 'Cette commande a été annulée.',
    },
};

export default function OrderPage() {
    const params = useParams();
    const id = params.id as string;
    const [order, setOrder] = useState<Order | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        async function fetchOrder() {
            try {
                const res = await fetch(`/api/orders/${id}`);
                if (!res.ok) {
                    setError('Commande introuvable.');
                    return;
                }
                const data = await res.json();
                setOrder(data);
            } catch {
                setError('Erreur de connexion.');
            } finally {
                setLoading(false);
            }
        }
        fetchOrder();
    }, [id]);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <Loader2 className="w-8 h-8 animate-spin text-neon-cyan" />
            </div>
        );
    }

    if (error || !order) {
        return (
            <div className="max-w-xl mx-auto px-4 py-20 text-center">
                <p className="text-muted-foreground text-lg">{error || 'Commande introuvable.'}</p>
                <Link href="/" className="text-neon-cyan hover:underline mt-4 inline-block">
                    Retour à l&apos;accueil
                </Link>
            </div>
        );
    }

    const status = statusConfig[order.status];
    const StatusIcon = status.icon;

    const whatsappMessage = `Bonjour, je voudrais le statut de ma commande ${order.id} (${order.productName}).`;

    return (
        <div className="max-w-2xl mx-auto px-4 py-12">
            <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="mb-8">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-white transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Retour à l&apos;accueil
                </Link>
            </motion.div>

            <SectionHeader title={`Commande ${order.id}`} />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
            >
                {/* Status Card */}
                <div className="glass rounded-2xl p-8 text-center">
                    <div className={`inline-flex p-4 rounded-full ${status.bg} ${status.color} mb-4`}>
                        <StatusIcon className="w-10 h-10" />
                    </div>
                    <h2 className={`text-2xl font-bold mb-2 ${status.color}`}>{status.label}</h2>
                    <p className="text-muted-foreground">{status.description}</p>
                </div>

                {/* Order Details */}
                <div className="glass rounded-2xl p-6">
                    <h3 className="font-semibold text-white mb-4">Détails de la commande</h3>
                    <dl className="space-y-3">
                        {[
                            { label: 'Produit', value: order.productName },
                            { label: 'Montant', value: `${order.priceTND} TND` },
                            { label: 'Nom', value: order.customerName },
                            { label: 'Email', value: order.customerEmail },
                            { label: 'Date', value: new Date(order.createdAt).toLocaleString('fr-TN') },
                        ].map((item) => (
                            <div key={item.label} className="flex justify-between text-sm">
                                <dt className="text-muted-foreground">{item.label}</dt>
                                <dd className="text-white font-medium">{item.value}</dd>
                            </div>
                        ))}
                    </dl>
                </div>

                {/* WhatsApp CTA */}
                {order.status === 'PENDING_PAYMENT' && (
                    <a
                        href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '21600000000'}?text=${encodeURIComponent(whatsappMessage)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block"
                    >
                        <GlowButton className="w-full" size="lg">
                            <MessageCircle className="w-5 h-5" />
                            Contacter via WhatsApp
                        </GlowButton>
                    </a>
                )}
            </motion.div>
        </div>
    );
}

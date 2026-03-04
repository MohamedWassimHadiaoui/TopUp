'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useState, useEffect, Suspense } from 'react';
import { motion } from 'framer-motion';
import { getProductBySlug } from '@/lib/products';
import { Product, Order } from '@/types';
import { GlowButton } from '@/components/ui/glow-button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { SectionHeader } from '@/components/ui/section-header';
import { useAuth } from '@/components/auth/auth-provider';
import {
    ArrowLeft,
    CheckCircle2,
    Copy,
    MessageCircle,
    Loader2,
    CreditCard,
    Smartphone,
    Building2,
} from 'lucide-react';
import Link from 'next/link';

function CheckoutContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const { user } = useAuth();
    const sku = searchParams.get('sku');
    const [product, setProduct] = useState<Product | null>(null);
    const [step, setStep] = useState<'form' | 'payment' | 'done'>('form');
    const [order, setOrder] = useState<Order | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [copied, setCopied] = useState('');

    const [form, setForm] = useState({
        name: '',
        email: '',
        whatsapp: '',
    });

    // Auto-fill from user account
    useEffect(() => {
        if (user) {
            setForm((prev) => ({
                name: prev.name || user.name,
                email: prev.email || user.email,
                whatsapp: prev.whatsapp || user.whatsapp,
            }));
        }
    }, [user]);

    useEffect(() => {
        if (sku) {
            const p = getProductBySlug(sku);
            setProduct(p || null);
        }
    }, [sku]);

    if (!sku || !product) {
        return (
            <div className="max-w-2xl mx-auto px-4 py-20 text-center">
                <p className="text-muted-foreground text-lg">Produit non trouvé.</p>
                <Link href="/catalog" className="text-neon-cyan hover:underline mt-4 inline-block">
                    Retour au catalogue
                </Link>
            </div>
        );
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const res = await fetch('/api/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    productSlug: product.slug,
                    productName: product.name,
                    priceTND: product.priceTND || 0,
                    customerName: form.name,
                    customerEmail: form.email,
                    customerWhatsApp: form.whatsapp,
                }),
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.error || 'Une erreur est survenue.');
                setLoading(false);
                return;
            }

            setOrder(data);
            setStep('payment');
        } catch {
            setError('Erreur de connexion.');
        } finally {
            setLoading(false);
        }
    };

    const copyToClipboard = (text: string, label: string) => {
        navigator.clipboard.writeText(text);
        setCopied(label);
        setTimeout(() => setCopied(''), 2000);
    };

    const whatsappMessage = order
        ? `Bonjour, j'ai payé la commande ${order.id} (Produit: ${product.name}${product.priceTND ? `, Montant: ${product.priceTND} TND` : ''}). Voici la preuve:`
        : '';

    const paymentMethods = [
        {
            id: 'd17',
            icon: Smartphone,
            name: 'D17',
            instruction: `Payez au numéro XXXXXXXX avec la note: ${order?.id || ''}`,
        },
        {
            id: 'edinar',
            icon: CreditCard,
            name: 'e-Dinar',
            instruction: `Payez au numéro XXXXXXXX avec la note: ${order?.id || ''}`,
        },
        {
            id: 'bank',
            icon: Building2,
            name: 'Virement bancaire',
            instruction: `RIB: XX XXX XXXXX XXXXXXXX XX — Note: ${order?.id || ''}`,
        },
    ];

    return (
        <div className="max-w-2xl mx-auto px-4 py-12">
            <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="mb-8">
                <Link
                    href={`/p/${product.slug}`}
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-white transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Retour au produit
                </Link>
            </motion.div>

            <SectionHeader title="Checkout" subtitle={`${product.name}${product.priceTND ? ` — ${product.priceTND} TND` : ''}`} />

            {/* Step Indicator */}
            <div className="flex items-center justify-center gap-2 mb-10">
                {['Vos infos', 'Paiement', 'Confirmation'].map((label, i) => {
                    const stepIndex = step === 'form' ? 0 : step === 'payment' ? 1 : 2;
                    return (
                        <div key={label} className="flex items-center gap-2">
                            <div
                                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-colors ${i <= stepIndex
                                    ? 'bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/30'
                                    : 'bg-white/5 text-muted-foreground border border-white/10'
                                    }`}
                            >
                                {i < stepIndex ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
                            </div>
                            <span
                                className={`text-xs hidden sm:inline ${i <= stepIndex ? 'text-white' : 'text-muted-foreground'
                                    }`}
                            >
                                {label}
                            </span>
                            {i < 2 && <div className="w-8 h-px bg-white/10" />}
                        </div>
                    );
                })}
            </div>

            {/* Form Step */}
            {step === 'form' && (
                <motion.form
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass rounded-2xl p-6 space-y-5"
                >
                    <div>
                        <Label htmlFor="name">Nom complet</Label>
                        <Input
                            id="name"
                            required
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            className="mt-1.5 bg-white/5 border-white/10 focus:border-neon-cyan/30"
                            placeholder="Votre nom"
                        />
                    </div>

                    <div>
                        <Label htmlFor="email">Email</Label>
                        <Input
                            id="email"
                            type="email"
                            required
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            className="mt-1.5 bg-white/5 border-white/10 focus:border-neon-cyan/30"
                            placeholder="votre@email.com"
                        />
                    </div>

                    <div>
                        <Label htmlFor="whatsapp">Numéro WhatsApp</Label>
                        <Input
                            id="whatsapp"
                            required
                            value={form.whatsapp}
                            onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                            className="mt-1.5 bg-white/5 border-white/10 focus:border-neon-cyan/30"
                            placeholder="216XXXXXXXX"
                        />
                    </div>

                    {error && (
                        <p className="text-sm text-destructive bg-destructive/10 rounded-lg px-4 py-2">
                            {error}
                        </p>
                    )}

                    <GlowButton type="submit" className="w-full" size="lg" disabled={loading}>
                        {loading ? (
                            <>
                                <Loader2 className="w-5 h-5 animate-spin" />
                                Traitement...
                            </>
                        ) : (
                            <>
                                Confirmer la commande
                                <CheckCircle2 className="w-5 h-5" />
                            </>
                        )}
                    </GlowButton>
                </motion.form>
            )}

            {/* Payment Step */}
            {step === 'payment' && order && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                >
                    {/* Order ID */}
                    <div className="glass rounded-2xl p-6 text-center">
                        <p className="text-sm text-muted-foreground mb-2">Numéro de commande</p>
                        <div className="flex items-center justify-center gap-3">
                            <span className="text-2xl font-bold gradient-text">{order.id}</span>
                            <button
                                onClick={() => copyToClipboard(order.id, 'orderId')}
                                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
                                title="Copier"
                            >
                                {copied === 'orderId' ? (
                                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                                ) : (
                                    <Copy className="w-4 h-4 text-muted-foreground" />
                                )}
                            </button>
                        </div>
                        <p className="text-xs text-muted-foreground mt-2">
                            Montant à payer: <strong className="text-white">{product.priceTND ? `${product.priceTND} TND` : 'Prix sur demande'}</strong>
                        </p>
                    </div>

                    {/* Payment methods */}
                    <div className="space-y-3">
                        <h3 className="font-semibold text-white text-center">Choisissez votre méthode de paiement</h3>
                        {paymentMethods.map((method) => (
                            <div
                                key={method.id}
                                className="glass glass-hover rounded-xl p-4 flex items-start gap-4"
                            >
                                <div className="p-2.5 rounded-lg bg-neon-cyan/10 text-neon-cyan">
                                    <method.icon className="w-5 h-5" />
                                </div>
                                <div className="flex-1">
                                    <p className="font-medium text-white text-sm">{method.name}</p>
                                    <p className="text-sm text-muted-foreground mt-1">{method.instruction}</p>
                                </div>
                                <button
                                    onClick={() => copyToClipboard(method.instruction, method.id)}
                                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors flex-shrink-0 cursor-pointer"
                                >
                                    {copied === method.id ? (
                                        <CheckCircle2 className="w-4 h-4 text-green-400" />
                                    ) : (
                                        <Copy className="w-4 h-4 text-muted-foreground" />
                                    )}
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* WhatsApp proof */}
                    <a
                        href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '21600000000'}?text=${encodeURIComponent(whatsappMessage)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block"
                    >
                        <GlowButton className="w-full" size="lg">
                            <MessageCircle className="w-5 h-5" />
                            Envoyer la preuve sur WhatsApp
                        </GlowButton>
                    </a>

                    <button
                        onClick={() => setStep('done')}
                        className="w-full text-center text-sm text-muted-foreground hover:text-white transition-colors cursor-pointer py-2"
                    >
                        J&apos;ai déjà envoyé ma preuve →
                    </button>
                </motion.div>
            )}

            {/* Done Step */}
            {step === 'done' && order && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="glass rounded-2xl p-8 text-center"
                >
                    <div className="inline-flex p-4 rounded-full bg-green-500/10 text-green-400 mb-4">
                        <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">Commande enregistrée !</h3>
                    <p className="text-muted-foreground mb-6">
                        Votre commande <strong className="text-white">{order.id}</strong> est en attente de
                        paiement. Nous vous enverrons votre code dès confirmation.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                        <Link href={`/order/${order.id}`}>
                            <GlowButton variant="outline">Suivre ma commande</GlowButton>
                        </Link>
                        <Link href="/catalog">
                            <GlowButton variant="secondary">Continuer mes achats</GlowButton>
                        </Link>
                    </div>
                </motion.div>
            )}
        </div>
    );
}

export default function CheckoutPage() {
    return (
        <Suspense
            fallback={
                <div className="flex items-center justify-center min-h-[60vh]">
                    <Loader2 className="w-8 h-8 animate-spin text-neon-cyan" />
                </div>
            }
        >
            <CheckoutContent />
        </Suspense>
    );
}

'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Product } from '@/types';
import { GlowButton } from '@/components/ui/glow-button';
import { Badge } from '@/components/ui/badge';
import { ProductBrandImage } from '@/components/products/product-brand-image';
import { ContactModal } from '@/components/ui/contact-modal';
import {
    ArrowLeft,
    ShoppingCart,
    MessageCircle,
    Gamepad2,
    Tv,
    Cpu,
    ChevronDown,
    ChevronUp,
    CheckCircle2,
} from 'lucide-react';
import { useState } from 'react';
import { categoryLabels } from '@/lib/products';

const categoryIcons = { gaming: Gamepad2, streaming: Tv, tech: Cpu };

interface Props {
    product: Product;
}

export function ProductDetailClient({ product }: Props) {
    const Icon = categoryIcons[product.category];
    const [openFaq, setOpenFaq] = useState<number | null>(null);
    const [contactOpen, setContactOpen] = useState(false);
    const hasPrice = product.priceTND != null;

    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            {/* Back */}
            <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="mb-8"
            >
                <Link
                    href="/catalog"
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-white transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Retour au catalogue
                </Link>
            </motion.div>

            {/* Product Brand Hero */}
            <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="rounded-2xl overflow-hidden mb-8"
            >
                <ProductBrandImage
                    slug={product.slug}
                    name={product.name}
                    category={product.category}
                    value={product.value}
                    hero
                    className="aspect-[21/9]"
                />
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                {/* Left: Product info */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="lg:col-span-3"
                >
                    {/* Category + badges */}
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 rounded-lg bg-white/5 text-neon-cyan">
                            <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-sm text-muted-foreground">
                            {categoryLabels[product.category]}
                        </span>
                        {product.region && (
                            <Badge variant="secondary" className="text-xs">
                                {product.region}
                            </Badge>
                        )}
                        {product.badge && (
                            <Badge className="bg-neon-cyan/10 text-neon-cyan border-neon-cyan/20 text-xs">
                                {product.badge}
                            </Badge>
                        )}
                    </div>

                    {/* Name */}
                    <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">{product.name}</h1>

                    {/* Description */}
                    <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                        {product.shortDescription}
                    </p>

                    {/* How to redeem */}
                    <div className="glass rounded-2xl p-6 mb-6">
                        <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
                            <CheckCircle2 className="w-5 h-5 text-neon-cyan" />
                            Comment utiliser
                        </h3>
                        <ol className="space-y-3">
                            {product.redeemSteps.map((step, i) => (
                                <li key={i} className="flex gap-3 text-sm text-muted-foreground">
                                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-neon-cyan/10 text-neon-cyan text-xs flex items-center justify-center font-semibold">
                                        {i + 1}
                                    </span>
                                    {step}
                                </li>
                            ))}
                        </ol>
                    </div>

                    {/* FAQ */}
                    {product.faq.length > 0 && (
                        <div className="glass rounded-2xl p-6">
                            <h3 className="font-semibold text-white mb-4">Questions fréquentes</h3>
                            <div className="space-y-2">
                                {product.faq.map((item, i) => (
                                    <div key={i} className="border-b border-white/5 last:border-0">
                                        <button
                                            onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                            className="w-full flex items-center justify-between py-3 text-left text-sm cursor-pointer"
                                        >
                                            <span className="text-white font-medium">{item.question}</span>
                                            {openFaq === i ? (
                                                <ChevronUp className="w-4 h-4 text-muted-foreground" />
                                            ) : (
                                                <ChevronDown className="w-4 h-4 text-muted-foreground" />
                                            )}
                                        </button>
                                        {openFaq === i && (
                                            <motion.p
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: 'auto' }}
                                                className="text-sm text-muted-foreground pb-3"
                                            >
                                                {item.answer}
                                            </motion.p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </motion.div>

                {/* Right: Price + CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="lg:col-span-2"
                >
                    <div className="glass rounded-2xl p-6 sticky top-24">
                        {hasPrice ? (
                            <>
                                {/* Price */}
                                <div className="text-center mb-6">
                                    <span className="text-xs text-muted-foreground uppercase tracking-wider">Prix</span>
                                    <div className="flex items-baseline justify-center gap-2 mt-1">
                                        <p className="text-4xl font-bold text-white">
                                            {product.priceTND}{' '}
                                            <span className="text-lg font-normal text-muted-foreground">TND</span>
                                        </p>
                                        {product.originalPriceTND && (
                                            <span className="text-lg text-muted-foreground line-through">
                                                {product.originalPriceTND}
                                            </span>
                                        )}
                                    </div>
                                    {product.originalPriceTND && (
                                        <span className="inline-block mt-1 text-xs font-medium text-green-400 bg-green-400/10 px-2 py-0.5 rounded-full">
                                            Économisez {product.originalPriceTND - (product.priceTND || 0)} TND
                                        </span>
                                    )}
                                    {product.value && (
                                        <span className="text-sm text-neon-cyan">Valeur: {product.value}</span>
                                    )}
                                </div>

                                {/* CTAs */}
                                <div className="space-y-3">
                                    <Link href={`/checkout?sku=${product.slug}`} className="block">
                                        <GlowButton className="w-full" size="lg">
                                            <ShoppingCart className="w-5 h-5" />
                                            Acheter maintenant
                                        </GlowButton>
                                    </Link>
                                    <a
                                        href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '21600000000'}?text=${encodeURIComponent(`Bonjour, je suis intéressé par: ${product.name} (${product.priceTND} TND)`)}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="block"
                                    >
                                        <GlowButton variant="secondary" className="w-full" size="lg">
                                            <MessageCircle className="w-5 h-5" />
                                            Commander via WhatsApp
                                        </GlowButton>
                                    </a>
                                </div>
                            </>
                        ) : (
                            <>
                                {/* Contact-only section for products without price */}
                                <div className="text-center mb-6">
                                    <div className="inline-flex p-3 rounded-full bg-neon-cyan/10 text-neon-cyan mb-3">
                                        <MessageCircle className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-lg font-bold text-white mb-1">Prix sur demande</h3>
                                    <p className="text-sm text-muted-foreground">
                                        Contactez-nous pour obtenir le prix et commander
                                    </p>
                                    {product.value && (
                                        <span className="text-sm text-neon-cyan mt-1 inline-block">Valeur: {product.value}</span>
                                    )}
                                </div>

                                {/* WhatsApp CTA */}
                                <button onClick={() => setContactOpen(true)} className="w-full cursor-pointer">
                                    <GlowButton className="w-full" size="lg">
                                        <MessageCircle className="w-5 h-5" />
                                        Contactez-nous sur WhatsApp
                                    </GlowButton>
                                </button>
                            </>
                        )}

                        {/* Trust */}
                        <div className="mt-6 pt-6 border-t border-white/5 space-y-2">
                            {['Livraison en quelques minutes', 'Paiement local accepté', 'Support WhatsApp 7j/7'].map(
                                (text) => (
                                    <div key={text} className="flex items-center gap-2 text-xs text-muted-foreground">
                                        <CheckCircle2 className="w-3.5 h-3.5 text-neon-cyan" />
                                        {text}
                                    </div>
                                )
                            )}
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Contact Modal */}
            <ContactModal
                isOpen={contactOpen}
                onClose={() => setContactOpen(false)}
                productName={product.name}
            />
        </div>
    );
}


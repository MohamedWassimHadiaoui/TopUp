'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle } from 'lucide-react';
import { GlowButton } from '@/components/ui/glow-button';

interface ContactModalProps {
    isOpen: boolean;
    onClose: () => void;
    productName: string;
}

export function ContactModal({ isOpen, onClose, productName }: ContactModalProps) {
    const whatsappMessage = encodeURIComponent(
        `Bonjour, je suis intéressé par: ${productName}. Quel est le prix ?`
    );
    const whatsappUrl = `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '21600000000'}?text=${whatsappMessage}`;

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
                        onClick={onClose}
                    />
                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        transition={{ type: 'spring', duration: 0.5 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="glass rounded-2xl p-6 sm:p-8 max-w-md w-full relative border border-white/10">
                            {/* Close button */}
                            <button
                                onClick={onClose}
                                className="absolute top-4 right-4 p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
                            >
                                <X className="w-4 h-4 text-muted-foreground" />
                            </button>

                            {/* Content */}
                            <div className="text-center mb-6">
                                <div className="inline-flex p-3 rounded-full bg-neon-cyan/10 text-neon-cyan mb-4">
                                    <MessageCircle className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2">
                                    Contactez-nous
                                </h3>
                                <p className="text-sm text-muted-foreground">
                                    Envoyez-nous un message sur WhatsApp pour obtenir le prix et commander{' '}
                                    <strong className="text-white">{productName}</strong>
                                </p>
                            </div>

                            {/* WhatsApp CTA */}
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block"
                            >
                                <GlowButton className="w-full" size="lg">
                                    <MessageCircle className="w-5 h-5" />
                                    Envoyer un message WhatsApp
                                </GlowButton>
                            </a>

                            <p className="text-xs text-muted-foreground text-center mt-4">
                                Réponse rapide · Support 7j/7
                            </p>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}

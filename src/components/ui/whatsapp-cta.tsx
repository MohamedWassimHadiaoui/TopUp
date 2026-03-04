'use client';

import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface WhatsAppCTAProps {
    floating?: boolean;
    message?: string;
    label?: string;
    phoneNumber?: string;
}

export function WhatsAppCTA({
    floating = true,
    message = 'Bonjour, je suis intéressé par vos produits.',
    label = 'WhatsApp',
    phoneNumber,
}: WhatsAppCTAProps) {
    const phone = phoneNumber || process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '21600000000';
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    if (floating) {
        return (
            <motion.a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-shadow"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 1.5, type: 'spring', stiffness: 200 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Contacter via WhatsApp"
            >
                <MessageCircle className="w-5 h-5" />
                <span className="hidden sm:inline font-medium text-sm">{label}</span>
            </motion.a>
        );
    }

    return (
        <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-xl font-medium hover:bg-[#20bd5a] transition-colors"
        >
            <MessageCircle className="w-5 h-5" />
            {label}
        </a>
    );
}

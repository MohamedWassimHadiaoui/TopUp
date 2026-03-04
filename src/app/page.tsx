'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Zap, CreditCard, MessageCircle, Gamepad2, Tv, Cpu } from 'lucide-react';
import { GlowButton } from '@/components/ui/glow-button';
import { SectionHeader } from '@/components/ui/section-header';
import { ProductGrid } from '@/components/products/product-grid';
import { getFeaturedProducts } from '@/lib/products';

const trustBadges = [
  { icon: Zap, label: 'Livraison instant', description: 'Codes envoyés en minutes' },
  { icon: CreditCard, label: 'Paiement local', description: 'D17, e-Dinar, virement' },
  { icon: MessageCircle, label: 'Support WhatsApp', description: 'Réponse rapide 7j/7' },
];

const categoryCards = [
  {
    href: '/gaming',
    icon: Gamepad2,
    label: 'Gaming',
    description: 'Steam, PSN, Razer Gold, top-ups',
    color: 'from-cyan-500/20 to-cyan-500/5',
    iconColor: 'text-neon-cyan',
  },
  {
    href: '/streaming',
    icon: Tv,
    label: 'Streaming',
    description: 'Netflix, Spotify, YouTube Premium',
    color: 'from-purple-500/20 to-purple-500/5',
    iconColor: 'text-neon-purple',
  },
  {
    href: '/tech',
    icon: Cpu,
    label: 'Tech',
    description: 'VPN, Microsoft 365, licences, eSIM',
    color: 'from-pink-500/20 to-pink-500/5',
    iconColor: 'text-neon-magenta',
  },
];

export default function HomePage() {
  const featured = getFeaturedProducts().slice(0, 8);

  return (
    <div className="relative">
      {/* ─── HERO ─── */}
      <section className="relative flex flex-col items-center justify-center min-h-[70vh] sm:min-h-[85vh] px-4 text-center overflow-hidden">
        {/* Gradient orbs */}
        <div className="absolute top-20 left-1/4 w-48 sm:w-72 h-48 sm:h-72 bg-neon-cyan/10 rounded-full blur-[100px] sm:blur-[120px] pointer-events-none" />
        <div className="absolute bottom-20 right-1/4 w-48 sm:w-72 h-48 sm:h-72 bg-neon-purple/10 rounded-full blur-[100px] sm:blur-[120px] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-6"
        >
          <Image
            src="/brand/topuptn-logo.png"
            alt="TOPUP TN"
            width={100}
            height={100}
            className="mx-auto rounded-2xl"
            priority
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-7xl font-bold mb-4"
        >
          <span className="gradient-text">TOPUP</span>{' '}
          <span className="text-white">TN</span>
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="gradient-line w-48 mb-6"
        />

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-sm sm:text-lg md:text-xl text-muted-foreground tracking-[0.15em] sm:tracking-[0.3em] uppercase font-medium mb-8"
        >
          Gaming &bull; Streaming &bull; Tech
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link href="/catalog">
            <GlowButton size="lg">
              Explorer le catalogue
              <ArrowRight className="w-5 h-5" />
            </GlowButton>
          </Link>
          <a
            href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '21600000000'}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <GlowButton variant="secondary" size="lg">
              <MessageCircle className="w-5 h-5" />
              Commander via WhatsApp
            </GlowButton>
          </a>
        </motion.div>
      </section>

      {/* ─── TRUST BADGES ─── */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {trustBadges.map((badge, i) => (
            <motion.div
              key={badge.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-2xl p-6 text-center"
            >
              <div className="inline-flex p-3 rounded-xl bg-neon-cyan/10 text-neon-cyan mb-4">
                <badge.icon className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-white mb-1">{badge.label}</h3>
              <p className="text-sm text-muted-foreground">{badge.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── CATEGORIES ─── */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <SectionHeader
          title="Nos catégories"
          subtitle="Trouvez exactement ce dont vous avez besoin"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categoryCards.map((cat, i) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link href={cat.href}>
                <div
                  className={`group glass glass-hover rounded-2xl p-8 bg-gradient-to-br ${cat.color} cursor-pointer transition-all duration-300 hover:glow-border`}
                >
                  <div className={`inline-flex p-3 rounded-xl bg-white/5 ${cat.iconColor} mb-4`}>
                    <cat.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-neon-cyan transition-colors">
                    {cat.label}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">{cat.description}</p>
                  <div className="flex items-center gap-2 text-sm text-neon-cyan opacity-0 group-hover:opacity-100 transition-opacity">
                    <span>Voir les produits</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── FEATURED PRODUCTS ─── */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <SectionHeader
          title="Produits populaires"
          subtitle="Les plus demandés par notre communauté"
        />
        <ProductGrid products={featured} />
        <div className="text-center mt-10">
          <Link href="/catalog">
            <GlowButton variant="outline">
              Voir tout le catalogue
              <ArrowRight className="w-4 h-4" />
            </GlowButton>
          </Link>
        </div>
      </section>

      {/* ─── CTA SECTION ─── */}
      <section className="max-w-4xl mx-auto px-4 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-6 sm:p-10 md:p-16 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-magenta" />
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
            Prêt à <span className="gradient-text">commander</span> ?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Choisissez votre produit, payez via D17 ou e-Dinar, et recevez votre code en quelques
            minutes sur WhatsApp.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/catalog">
              <GlowButton size="lg">
                Explorer le catalogue
                <ArrowRight className="w-5 h-5" />
              </GlowButton>
            </Link>
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '21600000000'}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GlowButton variant="secondary" size="lg">
                <MessageCircle className="w-5 h-5" />
                Nous contacter
              </GlowButton>
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

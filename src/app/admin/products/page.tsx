'use client';

import { motion } from 'framer-motion';
import { products } from '@/data/products';
import { Badge } from '@/components/ui/badge';
import { ProductBrandImage } from '@/components/products/product-brand-image';
import { Gamepad2, Tv, Cpu } from 'lucide-react';

const categoryConfig = {
    gaming: { label: 'Gaming', color: 'text-neon-cyan', bg: 'bg-neon-cyan/10', icon: Gamepad2 },
    streaming: { label: 'Streaming', color: 'text-neon-purple', bg: 'bg-neon-purple/10', icon: Tv },
    tech: { label: 'Tech', color: 'text-neon-magenta', bg: 'bg-neon-magenta/10', icon: Cpu },
};

export default function ProductsPage() {
    return (
        <div>
            <div className="mb-6">
                <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1">Produits</h1>
                <p className="text-muted-foreground text-sm">
                    {products.length} produits dans le catalogue
                </p>
            </div>

            {/* Product table */}
            <div className="glass rounded-xl overflow-hidden">
                {/* Header — hidden on mobile */}
                <div className="hidden lg:grid grid-cols-12 gap-4 px-5 py-3 border-b border-white/5 text-xs text-muted-foreground uppercase tracking-wider">
                    <div className="col-span-1">Image</div>
                    <div className="col-span-4">Produit</div>
                    <div className="col-span-2">Catégorie</div>
                    <div className="col-span-2">Région</div>
                    <div className="col-span-1">Valeur</div>
                    <div className="col-span-2 text-right">Prix TND</div>
                </div>

                <div className="divide-y divide-white/5">
                    {products.map((product, i) => {
                        const cat = categoryConfig[product.category];
                        return (
                            <motion.div
                                key={product.slug}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: i * 0.02 }}
                                className="grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-4 items-center px-5 py-3 hover:bg-white/[0.02] transition-colors"
                            >
                                {/* Brand image */}
                                <div className="col-span-1 hidden lg:block">
                                    <div className="w-10 h-10 rounded-lg overflow-hidden">
                                        <ProductBrandImage
                                            slug={product.slug}
                                            name={product.name}
                                            category={product.category}
                                            className="w-full h-full"
                                        />
                                    </div>
                                </div>

                                {/* Name */}
                                <div className="lg:col-span-4">
                                    <p className="text-sm font-medium text-white">
                                        {product.name}
                                    </p>
                                    <p className="text-xs text-muted-foreground lg:hidden">
                                        {cat.label} · {product.region || '—'} · {product.priceTND ? `${product.priceTND} TND` : 'Sur demande'}
                                    </p>
                                </div>

                                {/* Category */}
                                <div className="col-span-2 hidden lg:block">
                                    <Badge className={`${cat.bg} ${cat.color} border-0 text-xs`}>
                                        {cat.label}
                                    </Badge>
                                </div>

                                {/* Region */}
                                <div className="col-span-2 hidden lg:block">
                                    <span className="text-sm text-muted-foreground">
                                        {product.region || '—'}
                                    </span>
                                </div>

                                {/* Value */}
                                <div className="col-span-1 hidden lg:block">
                                    <span className="text-sm text-muted-foreground">
                                        {product.value || '—'}
                                    </span>
                                </div>

                                {/* Price */}
                                <div className="col-span-2 hidden lg:block text-right">
                                    <span className="text-sm font-semibold text-white">
                                        {product.priceTND ? `${product.priceTND} TND` : 'Sur demande'}
                                    </span>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

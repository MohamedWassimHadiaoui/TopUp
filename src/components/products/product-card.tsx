'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Product } from '@/types';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { ProductBrandImage } from './product-brand-image';

interface ProductCardProps {
    product: Product;
    index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
    const hasPrice = product.priceTND != null;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05, ease: 'easeOut' }}
        >
            <Link href={`/p/${product.slug}`}>
                <motion.div
                    whileHover={{
                        y: -4,
                        transition: { duration: 0.2 },
                    }}
                    className="group glass glass-hover rounded-2xl overflow-hidden h-full flex flex-col cursor-pointer transition-all duration-300 hover:glow-border"
                >
                    {/* Product Brand Card */}
                    <div className="relative overflow-hidden">
                        <ProductBrandImage
                            slug={product.slug}
                            name={product.name}
                            category={product.category}
                            value={product.value}
                        />
                        {/* Badge overlay */}
                        {product.badge && (
                            <div className="absolute top-3 right-3">
                                <Badge
                                    variant="secondary"
                                    className="bg-neon-cyan/20 text-neon-cyan border-neon-cyan/30 text-xs backdrop-blur-sm"
                                >
                                    {product.badge}
                                </Badge>
                            </div>
                        )}
                    </div>

                    <div className="p-5 flex flex-col flex-1">
                        {/* Name */}
                        <h3 className="font-semibold text-white group-hover:text-neon-cyan transition-colors mb-1.5 line-clamp-2">
                            {product.name}
                        </h3>

                        {/* Region */}
                        {product.region && (
                            <span className="text-xs text-muted-foreground mb-2">
                                Région: {product.region}
                            </span>
                        )}

                        {/* Description */}
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-4 flex-1">
                            {product.shortDescription}
                        </p>

                        {/* Bottom: price or contact */}
                        <div className="flex items-center justify-between pt-3 border-t border-white/5">
                            {hasPrice ? (
                                <div>
                                    <span className="text-xs text-muted-foreground">À partir de</span>
                                    <div className="flex items-baseline gap-2">
                                        <p className="text-lg font-bold text-white">
                                            {product.priceTND}{' '}
                                            <span className="text-sm font-normal text-muted-foreground">TND</span>
                                        </p>
                                        {product.originalPriceTND && (
                                            <span className="text-sm text-muted-foreground line-through">
                                                {product.originalPriceTND}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            ) : (
                                <div className="flex items-center gap-2">
                                    <MessageCircle className="w-4 h-4 text-neon-cyan" />
                                    <span className="text-sm font-semibold text-neon-cyan">Contactez-nous</span>
                                </div>
                            )}
                            <div className="p-2 rounded-lg bg-white/5 group-hover:bg-neon-cyan/10 transition-colors">
                                <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-neon-cyan transition-colors" />
                            </div>
                        </div>
                    </div>
                </motion.div>
            </Link>
        </motion.div>
    );
}

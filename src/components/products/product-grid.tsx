'use client';

import { Product } from '@/types';
import { ProductCard } from './product-card';
import { PackageX } from 'lucide-react';

interface ProductGridProps {
    products: Product[];
}

export function ProductGrid({ products }: ProductGridProps) {
    if (products.length === 0) {
        return (
            <div className="text-center py-16">
                <PackageX className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Aucun produit trouvé.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {products.map((product, i) => (
                <ProductCard key={product.slug} product={product} index={i} />
            ))}
        </div>
    );
}

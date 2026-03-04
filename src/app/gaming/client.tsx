'use client';

import { useState, useMemo } from 'react';
import { Product, Category } from '@/types';
import { ProductGrid } from '@/components/products/product-grid';
import { SectionHeader } from '@/components/ui/section-header';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { categoryLabels, categoryDescriptions } from '@/lib/products';

interface CategoryPageClientProps {
    category: Category;
    products: Product[];
}

export function CategoryPageClient({ category, products }: CategoryPageClientProps) {
    const [search, setSearch] = useState('');

    const filtered = useMemo(() => {
        if (!search.trim()) return products;
        const q = search.toLowerCase();
        return products.filter(
            (p) =>
                p.name.toLowerCase().includes(q) ||
                p.shortDescription.toLowerCase().includes(q)
        );
    }, [search, products]);

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <SectionHeader
                title={categoryLabels[category]}
                subtitle={categoryDescriptions[category]}
            />

            <div className="relative max-w-md mx-auto mb-10">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                    type="text"
                    placeholder={`Rechercher dans ${categoryLabels[category].toLowerCase()}...`}
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-10 bg-white/5 border-white/10 focus:border-neon-cyan/30 h-11"
                />
            </div>

            <ProductGrid products={filtered} />
        </div>
    );
}

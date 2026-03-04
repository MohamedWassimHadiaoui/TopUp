'use client';

import { useState, useMemo } from 'react';
import { ProductGrid } from '@/components/products/product-grid';
import { Filters } from '@/components/products/filters';
import { SectionHeader } from '@/components/ui/section-header';
import { searchProducts } from '@/lib/products';
import { Category } from '@/types';

export default function CatalogPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState<Category | null>(null);

    const filteredProducts = useMemo(
        () => searchProducts(searchQuery, activeCategory ?? undefined),
        [searchQuery, activeCategory]
    );

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <SectionHeader
                title="Catalogue"
                subtitle="Parcourez notre sélection de cartes cadeaux, abonnements et licences"
            />

            <Filters
                searchQuery={searchQuery}
                activeCategory={activeCategory}
                onSearchChange={setSearchQuery}
                onCategoryChange={setActiveCategory}
            />

            <ProductGrid products={filteredProducts} />
        </div>
    );
}

import { Metadata } from 'next';
import { getProductsByCategory, categoryDescriptions } from '@/lib/products';
import { CategoryPageClient } from './client';

export const metadata: Metadata = {
    title: 'Gaming — Cartes cadeaux & top-ups',
    description: categoryDescriptions.gaming,
};

export default function GamingPage() {
    const products = getProductsByCategory('gaming');
    return <CategoryPageClient category="gaming" products={products} />;
}

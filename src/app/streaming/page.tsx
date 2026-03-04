import { Metadata } from 'next';
import { getProductsByCategory, categoryDescriptions } from '@/lib/products';
import { CategoryPageClient } from '../gaming/client';

export const metadata: Metadata = {
    title: 'Streaming — Abonnements & cartes cadeaux',
    description: categoryDescriptions.streaming,
};

export default function StreamingPage() {
    const products = getProductsByCategory('streaming');
    return <CategoryPageClient category="streaming" products={products} />;
}

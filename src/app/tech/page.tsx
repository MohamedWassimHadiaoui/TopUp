import { Metadata } from 'next';
import { getProductsByCategory, categoryDescriptions } from '@/lib/products';
import { CategoryPageClient } from '../gaming/client';

export const metadata: Metadata = {
    title: 'Tech — VPN, licences & outils',
    description: categoryDescriptions.tech,
};

export default function TechPage() {
    const products = getProductsByCategory('tech');
    return <CategoryPageClient category="tech" products={products} />;
}

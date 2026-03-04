import { products } from '@/data/products';
import { Category, Product } from '@/types';

export function getAllProducts(): Product[] {
    return products;
}

export function getProductBySlug(slug: string): Product | undefined {
    return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: Category): Product[] {
    return products.filter((p) => p.category === category);
}

export function searchProducts(query: string, category?: Category): Product[] {
    const q = query.toLowerCase().trim();
    return products.filter((p) => {
        const matchesCategory = !category || p.category === category;
        const matchesQuery =
            !q ||
            p.name.toLowerCase().includes(q) ||
            p.shortDescription.toLowerCase().includes(q) ||
            p.slug.includes(q) ||
            (p.region && p.region.toLowerCase().includes(q));
        return matchesCategory && matchesQuery;
    });
}

export function getFeaturedProducts(): Product[] {
    return products.filter((p) => p.badge);
}

export const categoryLabels: Record<Category, string> = {
    gaming: 'Gaming',
    streaming: 'Streaming',
    tech: 'Tech',
};

export const categoryDescriptions: Record<Category, string> = {
    gaming: 'Cartes cadeaux, crédits et top-ups pour vos jeux favoris.',
    streaming: 'Abonnements et cartes cadeaux pour vos plateformes de streaming.',
    tech: 'VPN, licences, eSIM et outils tech essentiels.',
};

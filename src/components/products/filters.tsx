'use client';

import { Search, Gamepad2, Tv, Cpu, LayoutGrid } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Category } from '@/types';
import { cn } from '@/lib/utils';

interface FiltersProps {
    onSearchChange: (query: string) => void;
    onCategoryChange: (category: Category | null) => void;
    activeCategory: Category | null;
    searchQuery: string;
}

const categories = [
    { key: null, label: 'Tous', icon: LayoutGrid },
    { key: 'gaming' as Category, label: 'Gaming', icon: Gamepad2 },
    { key: 'streaming' as Category, label: 'Streaming', icon: Tv },
    { key: 'tech' as Category, label: 'Tech', icon: Cpu },
];

export function Filters({
    onSearchChange,
    onCategoryChange,
    activeCategory,
    searchQuery,
}: FiltersProps) {
    return (
        <div className="flex flex-col gap-4 mb-8">
            {/* Search */}
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                    type="text"
                    placeholder="Rechercher un produit..."
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="pl-10 bg-white/5 border-white/10 focus:border-neon-cyan/30 h-12 text-base"
                />
            </div>

            {/* Category Tabs — horizontal scroll on mobile */}
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1">
                {categories.map((cat) => (
                    <button
                        key={cat.key ?? 'all'}
                        onClick={() => onCategoryChange(cat.key)}
                        className={cn(
                            'flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer whitespace-nowrap flex-shrink-0',
                            'min-h-[44px]', // 44px minimum touch target
                            activeCategory === cat.key
                                ? 'bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/20'
                                : 'bg-white/5 border border-white/5 text-muted-foreground hover:text-white hover:bg-white/10'
                        )}
                    >
                        <cat.icon className="w-4 h-4" />
                        {cat.label}
                    </button>
                ))}
            </div>
        </div>
    );
}

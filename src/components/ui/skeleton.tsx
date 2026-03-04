'use client';

import { motion } from 'framer-motion';

export function ProductSkeleton() {
    return (
        <div className="glass rounded-2xl overflow-hidden">
            <div className="aspect-[4/3] bg-white/5 animate-pulse" />
            <div className="p-4 space-y-3">
                <div className="h-3 w-16 bg-white/5 rounded animate-pulse" />
                <div className="h-5 w-3/4 bg-white/5 rounded animate-pulse" />
                <div className="h-4 w-1/2 bg-white/5 rounded animate-pulse" />
                <div className="flex justify-between items-center pt-2">
                    <div className="h-6 w-20 bg-white/5 rounded animate-pulse" />
                    <div className="h-9 w-24 bg-white/5 rounded-lg animate-pulse" />
                </div>
            </div>
        </div>
    );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: count }).map((_, i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                >
                    <ProductSkeleton />
                </motion.div>
            ))}
        </div>
    );
}

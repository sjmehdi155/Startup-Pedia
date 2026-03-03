"use client";

import { useEffect, useState } from 'react';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/common/SectionHeader';
import { ProductCard } from '@/components/common/ProductCard';
import { api } from '@/lib/api';
import { Product } from '@/types';

export const MarketplacePreview = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const data = await api.getProducts();
                // Take 4 products for the marketplace preview
                setProducts(data.slice(0, 4));
            } catch (error) {
                console.error("Failed to fetch products:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    if (loading) {
        return (
            <section className="py-20 bg-slate-50">
                <Container>
                    <div className="h-96 flex items-center justify-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                    </div>
                </Container>
            </section>
        );
    }

    return (
        <section className="py-20 bg-slate-50">
            <Container>
                <SectionHeader
                    title="Essential Tools for Startups"
                    subtitle="Browse our curated marketplace of software, services, and resources to help your business thrive."
                    viewAllHref="/marketplace"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </Container>
        </section>
    );
};

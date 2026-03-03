"use client";

import { useEffect, useState } from 'react';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/common/SectionHeader';
import { ArticleCard } from '@/components/common/ArticleCard';
import { api } from '@/lib/api';
import { Article } from '@/types';

export const LatestArticles = () => {
    const [articles, setArticles] = useState<Article[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchArticles = async () => {
            try {
                const data = await api.getArticles();
                // Take the 3 most recent articles
                setArticles(data.slice(0, 3));
            } catch (error) {
                console.error("Failed to fetch articles:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchArticles();
    }, []);

    if (loading) {
        return (
            <section className="py-20 bg-white">
                <Container>
                    <div className="h-96 flex items-center justify-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                    </div>
                </Container>
            </section>
        );
    }

    return (
        <section className="py-20 bg-white">
            <Container>
                <SectionHeader
                    title="Latest Insights"
                    subtitle="Stay updated with the latest trends, success stories, and strategic advice from the startup world."
                    viewAllHref="/read"
                />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {articles.map((article) => (
                        <ArticleCard key={article.id} article={article} />
                    ))}
                </div>
            </Container>
        </section>
    );
};

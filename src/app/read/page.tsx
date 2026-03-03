import { ReadHero } from "@/sections/read/ReadHero";
import { CategorySection } from "@/sections/read/CategorySection";
import articlesData from "@/data/articles.json";
import { Article } from "@/types";

export default function ReadPage() {
    const articles = articlesData as Article[];

    const categories = [
        "Startups Stories",
        "SMBs",
        "HerStory",
        "Startup Learning",
        "Startup Funding",
        "Case Study"
    ];

    return (
        <div className="flex flex-col bg-white">
            <ReadHero />

            <div className="pb-16">
                {categories.map((category) => {
                    const categoryArticles = articles.filter(a => a.category === category);
                    // For dummy purposes, if a category has no articles, we'll repeat some or show empty
                    // In a real app, this would be handled differently
                    const displayedArticles = categoryArticles.length > 0
                        ? categoryArticles
                        : articles.slice(0, 3); // Fallback to first 3 if none found

                    return (
                        <CategorySection
                            key={category}
                            title={category}
                            articles={displayedArticles}
                        />
                    );
                })}
            </div>
        </div>
    );
}

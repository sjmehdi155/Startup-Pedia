import Link from "next/link";
import { Article } from "@/types";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/Card";
import { Calendar, User, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface ArticleCardProps {
    article: Article;
}

export const ArticleCard = ({ article }: ArticleCardProps) => {
    return (
        <Card className="overflow-hidden flex flex-col h-full group">
            <div className="relative aspect-video overflow-hidden">
                <img
                    src={article.image}
                    alt={article.title}
                    className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4">
                    <span className="bg-blue-600 text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">
                        {article.category}
                    </span>
                </div>
            </div>
            <CardHeader className="p-4 pb-2">
                <div className="flex items-center space-x-4 text-xs text-slate-500 mb-2">
                    <div className="flex items-center">
                        <Calendar size={12} className="mr-1" />
                        {article.date}
                    </div>
                    <div className="flex items-center">
                        <User size={12} className="mr-1" />
                        {article.author}
                    </div>
                </div>
                <h3 className="font-bold text-lg leading-tight group-hover:text-blue-600 transition-colors">
                    {article.title}
                </h3>
            </CardHeader>
            <CardContent className="p-4 pt-0 flex-grow">
                <p className="text-sm text-slate-600 line-clamp-2">
                    {article.excerpt}
                </p>
            </CardContent>
            <CardFooter className="p-4 pt-0">
                <Button variant="ghost" size="sm" className="px-0 hover:bg-transparent text-blue-600 flex items-center group/btn">
                    Read More <ArrowRight size={14} className="ml-1 transition-transform group-hover/btn:translate-x-1" />
                </Button>
            </CardFooter>
        </Card>
    );
};

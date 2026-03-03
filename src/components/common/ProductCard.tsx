import { Product } from "@/types";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/Card";
import { Star, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface ProductCardProps {
    product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
    return (
        <Card className="overflow-hidden flex flex-col h-full group">
            <div className="relative aspect-square overflow-hidden bg-white p-4">
                <img
                    src={product.image}
                    alt={product.name}
                    className="object-contain w-full h-full transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-1 shadow-sm">
                    <div className="flex items-center text-[10px] font-bold px-1 text-amber-500">
                        <Star size={10} className="fill-current mr-0.5" />
                        {product.rating}
                    </div>
                </div>
            </div>
            <CardHeader className="p-4 pb-1">
                <span className="text-[10px] text-blue-600 font-semibold uppercase tracking-wider">
                    {product.category}
                </span>
                <h3 className="font-bold text-base leading-tight mt-1 line-clamp-1">
                    {product.name}
                </h3>
            </CardHeader>
            <CardContent className="p-4 pt-0">
                <p className="text-xs text-slate-500 line-clamp-2 min-h-[2.5rem]">
                    {product.description}
                </p>
            </CardContent>
            <CardFooter className="p-4 pt-0 flex items-center justify-between border-t border-slate-50 mt-auto pt-4">
                <span className="text-lg font-bold text-slate-900">
                    {product.price}
                </span>
                <Button size="sm" className="h-8 w-8 p-0 rounded-full">
                    <ShoppingCart size={14} />
                </Button>
            </CardFooter>
        </Card>
    );
};

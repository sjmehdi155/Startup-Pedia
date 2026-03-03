import { Play, Calendar, User } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

interface Video {
    id: string;
    title: string;
    category: string;
    thumbnail: string;
    videoUrl: string;
    duration: string;
    description: string;
    author?: string;
    date?: string;
}

interface VideoCardProps {
    video: Video;
}

export const VideoCard = ({ video }: VideoCardProps) => {
    return (
        <Card className="overflow-hidden flex flex-col h-full group border-none shadow-none">
            <div className="relative aspect-video overflow-hidden rounded-2xl">
                <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center text-[#113768]">
                        <Play size={24} fill="currentColor" />
                    </div>
                </div>
                {video.duration && (
                    <div className="absolute bottom-2 right-2 bg-black/70 text-white text-[10px] px-1.5 py-0.5 rounded">
                        {video.duration}
                    </div>
                )}
            </div>
            <CardHeader className="p-4 pb-1 px-0">
                <div className="flex items-center space-x-4 text-xs text-slate-500 mb-2">
                    {video.date && (
                        <div className="flex items-center">
                            <Calendar size={12} className="mr-1" />
                            {video.date}
                        </div>
                    )}
                </div>
                <h3 className="font-bold text-lg leading-tight group-hover:text-blue-600 transition-colors line-clamp-2">
                    {video.title}
                </h3>
            </CardHeader>
            <CardContent className="p-4 pt-0 px-0 flex-grow">
                <p className="text-sm text-slate-600 line-clamp-2">
                    {video.description}
                </p>
            </CardContent>
        </Card>
    );
};

import { Container } from "@/components/ui/Container";
import { VideoCard } from "@/components/common/VideoCard";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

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

interface VideoCategorySectionProps {
    title: string;
    videos: Video[];
}

export const VideoCategorySection = ({ title, videos }: VideoCategorySectionProps) => {
    return (
        <section className="pt-16 pb-12 bg-white">
            <Container>
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold text-[#113768]">{title}</h2>
                    <Link
                        href={`/watch/category/${title.toLowerCase().replace(/\s+/g, '-')}`}
                        className="flex items-center text-sm font-semibold text-slate-500 hover:text-[#113768] transition-colors"
                    >
                        See all <ChevronRight size={16} className="ml-1" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {videos.map((video) => (
                        <VideoCard key={video.id} video={video} />
                    ))}
                </div>
            </Container>
        </section>
    );
};

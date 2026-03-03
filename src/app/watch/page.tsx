import { WatchHero } from "@/sections/watch/WatchHero";
import { VideoCategorySection } from "@/sections/watch/VideoCategorySection";
import videosData from "@/data/videos.json";

export default function WatchPage() {
    const videos = videosData;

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
            <WatchHero />

            <div className="bg-white py-12 border-b border-slate-100">
                <div className="max-w-4xl mx-auto text-center px-4">
                    <h2 className="text-3xl font-bold text-[#113768] mb-4">
                        We Create videos on Startups, Entrepreneurship and Small business!!!
                    </h2>
                </div>
            </div>

            <div className="pb-16">
                {categories.map((category) => {
                    const categoryVideos = videos.filter(v => v.category === category);
                    // For dummy purposes, if a category has no videos, we'll repeat some or show empty
                    const displayedVideos = categoryVideos.length > 0
                        ? categoryVideos
                        : videos.slice(0, 3);

                    return (
                        <VideoCategorySection
                            key={category}
                            title={category}
                            videos={displayedVideos}
                        />
                    );
                })}
            </div>
        </div>
    );
}

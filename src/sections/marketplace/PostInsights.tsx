"use client";

import Image from "next/image";
import { Heart, MessageCircle, Send, Bookmark, ChevronRight } from "lucide-react";

interface PostInsight {
    id: string;
    image: string;
    likes: string;
    comments: string;
    shares: string;
    saves: string;
    reach: string;
    accountsReached: string;
    contentInteractions: string;
    profileActivity: string;
}

const dummyPosts: Record<string, PostInsight[]> = {
    Instagram: [
        {
            id: "ig-1",
            image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1974&auto=format&fit=crop",
            likes: "1.2K",
            comments: "45",
            shares: "120",
            saves: "80",
            reach: "23,733",
            accountsReached: "23,576",
            contentInteractions: "2,045",
            profileActivity: "345"
        },
        {
            id: "ig-2",
            image: "https://images.unsplash.com/photo-1516245834210-c4c142787335?q=80&w=2069&auto=format&fit=crop",
            likes: "950",
            comments: "32",
            shares: "85",
            saves: "60",
            reach: "18,450",
            accountsReached: "18,200",
            contentInteractions: "1,560",
            profileActivity: "210"
        },
        {
            id: "ig-3",
            image: "https://images.unsplash.com/photo-1432888622747-4eb9a8f2c20e?q=80&w=2072&auto=format&fit=crop",
            likes: "2.1K",
            comments: "88",
            shares: "340",
            saves: "150",
            reach: "45,000",
            accountsReached: "44,800",
            contentInteractions: "4,200",
            profileActivity: "780"
        }
    ],
    Linkedin: [
        {
            id: "li-1",
            image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop",
            likes: "1.5K",
            comments: "67",
            shares: "210",
            saves: "95",
            reach: "32,450",
            accountsReached: "32,100",
            contentInteractions: "2,850",
            profileActivity: "420"
        },
        {
            id: "li-2",
            image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop",
            likes: "820",
            comments: "24",
            shares: "56",
            saves: "42",
            reach: "15,200",
            accountsReached: "15,050",
            contentInteractions: "1,120",
            profileActivity: "185"
        },
        {
            id: "li-3",
            image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=2074&auto=format&fit=crop",
            likes: "3.4K",
            comments: "156",
            shares: "580",
            saves: "230",
            reach: "68,000",
            accountsReached: "67,500",
            contentInteractions: "7,800",
            profileActivity: "1,240"
        }
    ]
};

export const PostInsights = ({ platform }: { platform: "Instagram" | "Linkedin" }) => {
    const posts = dummyPosts[platform];

    return (
        <div className="space-y-6">
            <h3 className="text-xl font-bold text-slate-800">{platform} Posts Insight:</h3>
            <div className="relative">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {posts.map((post) => (
                        <div key={post.id} className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                            <div className="relative h-48">
                                <Image
                                    src={post.image}
                                    alt="Post Content"
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            {/* Action Row */}
                            <div className="flex items-center justify-between p-4 border-b border-slate-50 text-slate-600">
                                <div className="flex gap-4">
                                    <div className="flex flex-col items-center gap-1">
                                        <Heart className="w-4 h-4" />
                                        <span className="text-[10px]">{post.likes}</span>
                                    </div>
                                    <div className="flex flex-col items-center gap-1">
                                        <MessageCircle className="w-4 h-4" />
                                        <span className="text-[10px]">{post.comments}</span>
                                    </div>
                                    <div className="flex flex-col items-center gap-1">
                                        <Send className="w-4 h-4" />
                                        <span className="text-[10px]">{post.shares}</span>
                                    </div>
                                </div>
                                <div className="flex flex-col items-center gap-1">
                                    <Bookmark className="w-4 h-4" />
                                    <span className="text-[10px]">{post.saves}</span>
                                </div>
                            </div>

                            {/* Stats */}
                            <div className="p-4 space-y-3">
                                <h4 className="text-xs font-bold text-slate-800 flex items-center gap-2">
                                    Overview <ChevronRight className="w-3 h-3" />
                                </h4>
                                <div className="space-y-2 text-[11px]">
                                    <div className="flex justify-between text-slate-600">
                                        <span>Accounts reached</span>
                                        <span className="font-bold text-slate-800">{post.accountsReached}</span>
                                    </div>
                                    <div className="flex justify-between text-slate-600">
                                        <span>Content interactions</span>
                                        <span className="font-bold text-slate-800">{post.contentInteractions}</span>
                                    </div>
                                    <div className="flex justify-between text-slate-600">
                                        <span>Profile activity</span>
                                        <span className="font-bold text-slate-800">{post.profileActivity}</span>
                                    </div>
                                </div>
                                <div className="pt-2 border-t border-slate-50 flex justify-between text-sm font-black text-[#113768]">
                                    <span>Reach</span>
                                    <span>{post.reach}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Scroll Arrow (Visual Only) */}
                <div className="absolute right-[-20px] top-1/2 -translate-y-1/2 w-10 h-10 bg-white border border-slate-100 rounded-full flex items-center justify-center shadow-lg cursor-pointer hidden md:flex">
                    <ChevronRight className="w-6 h-6 text-[#113768]" />
                </div>
            </div>

            <p className="text-[10px] text-slate-400 italic">
                Note :- Our average post reach is 200k+ with a monthly accounts impressions of 4 million
            </p>
        </div>
    );
};

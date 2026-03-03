"use client";

import { useState } from "react";
import Image from "next/image";
import { MessageSquare, Heart, Share2, MoreHorizontal, ChevronDown } from "lucide-react";

const dummyComments = [
    {
        id: "c1",
        user: "GianCarlo Sanchez",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop",
        handle: "giancarlo",
        time: "12m",
        text: "Lorem ipsum dolor sit amet consectetur. Odio dignissim morbi tincidunt sed malesuada cursus nullam et. Cras nullam pulvinar luctus pretium velit. Donec et quis amet risus.",
        likes: 12,
        replies: [
            {
                id: "c1-r1",
                user: "GianCarlo Sanchez",
                avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop",
                handle: "giancarlo",
                time: "10m",
                text: "Lorem ipsum dolor sit amet consectetur. Odio dignissim morbi tincidunt sed malesuada cursus nullam et.",
                likes: 5,
                replies: [
                    {
                        id: "c1-r1-r1",
                        user: "GianCarlo Sanchez",
                        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop",
                        handle: "giancarlo",
                        time: "8m",
                        text: "Lorem ipsum dolor sit amet consectetur. Odio dignissim morbi tincidunt sed malesuada cursus nullam et.",
                        likes: 2
                    }
                ]
            }
        ]
    },
    {
        id: "c2",
        user: "GianCarlo Sanchez",
        avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=1974&auto=format&fit=crop",
        handle: "giancarlo",
        time: "15m",
        text: "Lorem ipsum dolor sit amet consectetur. Odio dignissim morbi tincidunt sed malesuada cursus nullam et.",
        likes: 8
    }
];

export const StartupComments = () => {
    const [comment, setComment] = useState("");

    const CommentItem = ({ item, isReply = false }: { item: any; isReply?: boolean }) => (
        <div className={`flex gap-4 ${isReply ? 'mt-6 ml-12 border-l-2 border-slate-100 pl-6' : 'py-8 border-b border-slate-50'}`}>
            <div className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                <Image src={item.avatar} alt={item.user} fill className="object-cover" />
            </div>
            <div className="flex-grow space-y-2">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 text-sm">{item.user}</span>
                        <span className="text-slate-400 text-xs">@{item.handle}</span>
                        <span className="text-slate-300 text-xs">• {item.time}</span>
                    </div>
                    <button className="text-slate-400 hover:text-slate-600">
                        <MoreHorizontal className="w-4 h-4" />
                    </button>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">
                    {item.text}
                </p>
                <div className="flex items-center gap-6 pt-2">
                    <button className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-red-500 transition-colors">
                        <Heart className="w-4 h-4" />
                        <span>Like</span>
                    </button>
                    <button className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-[#113768] transition-colors">
                        <MessageSquare className="w-4 h-4" />
                        <span>Reply</span>
                    </button>
                    <span className="text-xs text-slate-300">{item.likes} likes</span>
                </div>

                {item.replies?.map((reply: any) => (
                    <CommentItem key={reply.id} item={reply} isReply />
                ))}
            </div>
        </div>
    );

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <MessageSquare className="w-5 h-5" />
                    What do you think?
                </h3>
            </div>

            {/* Input */}
            <div className="flex gap-4">
                <div className="w-10 h-10 bg-slate-100 rounded-full flex-shrink-0" />
                <div className="flex-grow flex flex-col gap-3">
                    <textarea
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="What do you think?"
                        className="w-full p-4 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#113768] text-sm h-24 transition-all"
                    />
                    <div className="flex justify-end">
                        <button className="bg-[#113768] text-white px-6 py-2 rounded-lg text-sm font-bold hover:bg-[#0d2a50] transition-colors">
                            Comment
                        </button>
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-2 text-xs font-bold text-slate-400 mb-4">
                Sort by: <span className="text-slate-900 flex items-center gap-1 cursor-pointer">Best <ChevronDown className="w-3 h-3" /></span>
            </div>

            <div className="space-y-4">
                {dummyComments.map((c) => (
                    <CommentItem key={c.id} item={c} />
                ))}
            </div>

            <div className="flex justify-center pt-8">
                <button className="text-sm font-bold text-[#113768] hover:underline">
                    View 28 more comment
                </button>
            </div>
        </div>
    );
};

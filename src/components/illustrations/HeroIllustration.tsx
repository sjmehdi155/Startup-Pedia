import { Cloud, Settings, Lightbulb, Target, PieChart, CircleDollarSign, Paperclip, Rocket } from "lucide-react";

export const HeroIllustration = () => {
    return (
        <div className="relative w-full aspect-square max-w-[650px] mx-auto flex items-center justify-center">
            <svg viewBox="0 0 800 800" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                <style>
                    {`
            .border-line { stroke: #000000; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
            .fill-navy { fill: #113768; }
            .fill-white { fill: #ffffff; }
            .accent { stroke: #113768; }
            /* Simple bouncing animations */
            @keyframes float {
              0%, 100% { transform: translateY(0); }
              50% { transform: translateY(-10px); }
            }
            .floating { animation: float 4s ease-in-out infinite; }
            .floating-slow { animation: float 6s ease-in-out infinite; }
            .floating-fast { animation: float 3s ease-in-out infinite; }
          `}
                </style>

                {/* Center Diamond Frame */}
                <path d="M400 150 L650 400 L400 650 L150 400 Z" className="border-line fill-white" />

                {/* Small scattering shapes */}
                <circle cx="280" cy="180" r="8" className="border-line" />
                <circle cx="580" cy="180" r="10" className="border-line" />
                <circle cx="400" cy="700" r="6" className="border-line" />
                <path d="M600 580 L610 590 L600 600 L590 590 Z" className="border-line" />
                <path d="M220 250 L235 265 L220 280 L205 265 Z" fill="#000" />
                <path d="M620 350 L630 360 L620 370 L610 360 Z" fill="#000" />
                <path d="M420 750 L430 760 L420 770 L410 760 Z" fill="#000" />

                {/* Abstract Person silhouette and shapes - matching the illustration's navy and white styling */}
                <g transform="translate(320, 260)">
                    {/* Head & Hair */}
                    <path d="M40 90 C40 30, 90 30, 90 90 Z" className="border-line fill-white" />
                    <path d="M30 40 Q40 10 55 20 Q70 -10 90 10 Q110 0 110 30 Q125 40 100 60 Q80 80 40 60 Z" fill="#000" />
                    {/* Face brief details */}
                    <path d="M60 55 L60 65 L65 65" className="border-line" strokeWidth="2" fill="none" />
                    <circle cx="80" cy="55" r="2" fill="#000" />
                    <path d="M70 80 Q80 85 90 80" stroke="#000" strokeWidth="2" fill="none" />

                    {/* Body/Shirt */}
                    <path d="M20 180 Q20 120 60 110 L90 110 Q130 120 150 160 L140 250 Q90 260 30 240 Z" className="border-line fill-navy" />
                    {/* Shirt details */}
                    <path d="M30 170 L145 180" stroke="#fff" strokeWidth="3" fill="none" />
                    <path d="M25 200 L140 210" stroke="#fff" strokeWidth="3" fill="none" />

                    {/* Arms */}
                    {/* Right Arm (pointing) */}
                    <path d="M30 180 Q-20 130 -40 50" className="border-line fill-white" />
                    <path d="M20 190 Q-10 140 -20 60" className="border-line fill-white" />
                    {/* Hand Pointing */}
                    <path d="M-40 50 Q-50 20 -30 20 Q-20 40 -20 60" className="border-line fill-white" />

                    {/* Left Arm (tucked) */}
                    <path d="M50 200 Q100 200 130 220" className="border-line fill-white" />
                    <path d="M60 210 Q100 210 120 220" className="border-line fill-white" />

                    {/* Legs */}
                    <path d="M35 240 L50 350" className="border-line" />
                    <path d="M110 250 L120 350" className="border-line" />
                    <path d="M80 305 L100 305 L100 325" className="border-line" fill="none" />
                </g>
            </svg>

            {/* HTML absolute positioned icons to replace the SVG graphic icons - easier to style and responsive */}
            <div className="absolute inset-0 z-10 pointer-events-none *:absolute *:flex *:items-center *:justify-center">

                {/* Top Left - Cloud */}
                <div className="top-[35%] left-[5%] floating-slow">
                    <Cloud size={64} className="text-[#000] fill-white" strokeWidth={1.5} />
                </div>

                {/* Top Left - Rocket */}
                <div className="top-[25%] left-[20%] floating-fast -rotate-45">
                    <Rocket size={100} className="text-[#000] fill-[#113768]" strokeWidth={1.5} />
                    {/* Rocket details to match image */}
                    <div className="absolute top-[30%] left-[30%] w-4 h-4 bg-white rounded-full border-2 border-black" />
                </div>

                {/* Top Center - Cloud */}
                <div className="top-[15%] left-[45%] floating">
                    <Cloud size={80} className="text-[#000] fill-white" strokeWidth={1.5} />
                </div>

                {/* Top Right - Lightbulb */}
                <div className="top-[15%] right-[25%] floating-slow">
                    <Lightbulb size={70} className="text-[#000] fill-white" strokeWidth={1.5} />
                    {/* Highlight in original image */}
                    <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-8 h-4 bg-[#113768] rounded-b border border-black z-[-1]" />
                </div>

                {/* Right - Gear */}
                <div className="top-[35%] right-[15%] floating">
                    <Settings size={80} className="text-[#000] fill-white" strokeWidth={4} />
                    {/* Inner dark bit */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border-4 border-black border-t-[#113768] border-b-[#113768]" />
                </div>

                {/* Mid-Right - Dollar Coin */}
                <div className="top-[50%] right-[3%] floating-fast">
                    <CircleDollarSign size={48} className="text-black fill-[#113768] bg-[#113768] rounded-full stroke-white" strokeWidth={1.5} />
                </div>

                {/* Bottom Right - Target */}
                <div className="top-[65%] right-[15%] floating-slow">
                    <Target size={80} className="text-black fill-white" strokeWidth={1.5} />
                    <div className="absolute top-[35%] left-[35%] w-[30%] h-[30%] bg-[#113768] rounded-full border border-black z-[-1]" />
                </div>

                {/* Bottom Right - Small Cloud */}
                <div className="bottom-[15%] right-[25%] floating">
                    <Cloud size={60} className="text-black fill-white" strokeWidth={1.5} />
                </div>

                {/* Bottom Left - Pie Chart */}
                <div className="bottom-[10%] left-[25%] floating-slow">
                    <PieChart size={90} className="text-black fill-white" strokeWidth={1.5} />
                    <div className="absolute inset-0 rounded-full border-[10px] border-l-[#113768] border-b-black border-r-transparent border-t-transparent opacity-80" />
                </div>

                {/* Bottom Left - Little Gear */}
                <div className="bottom-[35%] left-[35%] floating-fast">
                    <Settings size={40} className="text-black fill-white" strokeWidth={1.5} />
                </div>

                {/* Bottom Left - Dollar Coin */}
                <div className="bottom-[30%] left-[15%] floating">
                    <CircleDollarSign size={40} className="text-black fill-[#113768] bg-[#113768] rounded-full stroke-white" strokeWidth={1.5} />
                </div>

                {/* Mid Left - Paperclip */}
                <div className="top-[50%] left-[8%] floating-slow rotate-12">
                    <Paperclip size={50} className="text-black" strokeWidth={2} />
                </div>
            </div>
        </div>
    );
};

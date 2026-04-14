"use client";

import CardSwap, { Card } from '../../bits/CardSwap';

const cardData = [
    {
        title: "Anon",
        icon: "⚙",
        image: "https://picsum.photos/seed/anon/400/300",
        description: "A minimal and anonymous project with a focus on privacy."
    },
    {
        title: "TTDF",
        icon: "●",
        image: "https://picsum.photos/seed/smooth/400/300",
        description: "Smooth animations and transitions for a seamless experience."
    },
    {
        title: "BangCaptcha",
        icon: "</>",
        image: "https://picsum.photos/seed/reliable/400/300",
        description: "Reliable and robust solutions built for production."
    }
];

export default function IndexCardSwap() {
    return (
        <section className="relative w-full min-h-screen bg-[#0a0a0f] overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(120,80,180,0.15)_0%,transparent_70%)] pointer-events-none" />

            {/* Main Content */}
            <div className="relative z-10 min-h-screen flex items-center justify-center py-28 px-6 md:px-12">
                <div className="w-full max-w-[1200px] grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-20 items-center">
                    {/* Left Side - Text */}
                    <div className="flex flex-col gap-5 md:text-left text-center md:items-start items-center">
                        <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
                            Some projects I have worked on
                        </h2>
                        <p className="text-base md:text-xl text-white/60 leading-relaxed">
                            Check out my latest projects on GitHub!
                        </p>
                    </div>

                    {/* Right Side - Cards */}
                    <div className="w-full flex justify-center items-center overflow-visible">
                        <div className="w-full max-w-[500px] h-[480px] relative flex items-center justify-center">
                            <CardSwap
                                cardDistance={60}
                                verticalDistance={70}
                                delay={5000}
                                pauseOnHover={false}
                            >
                                {cardData.map((card, index) => (
                                    <Card key={index}>
                                        <div className="w-full h-full bg-gradient-to-br from-[#1a1a2e] to-[#16213e] rounded-[20px] border border-white/15 flex flex-col overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
                                            <div className="px-5 py-4 bg-black/40 border-b border-white/10 flex items-center gap-2.5 text-[15px] text-white font-medium z-[2] shrink-0">
                                                <span className="text-base">{card.icon}</span>
                                                <span>{card.title}</span>
                                            </div>
                                            <div className="flex-1 w-full overflow-hidden relative min-h-0">
                                                <img 
                                                    src={card.image} 
                                                    alt={card.title}
                                                    className="w-full h-full object-cover block"
                                                />
                                            </div>
                                            <p className="px-5 py-4 m-0 text-sm text-white/80 leading-relaxed bg-black/50 backdrop-blur-md z-[2] shrink-0">
                                                {card.description}
                                            </p>
                                        </div>
                                    </Card>
                                ))}
                            </CardSwap>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

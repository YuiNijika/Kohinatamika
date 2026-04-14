"use client";

import ScrollStack, { ScrollStackItem } from '../../bits/ScrollStack';

const cards = [
    {
        title: "项目展示",
        description: "浏览我们的核心项目和技术成果",
        icon: "🚀"
    },
    {
        title: "技术栈",
        description: "探索我们使用的现代技术和工具",
        icon: "⚡"
    },
    {
        title: "社区贡献",
        description: "参与开源，共同构建更好的未来",
        icon: "💡"
    }
];

export default function IndexScrollStack() {
    return (
        <section className="relative w-full min-h-screen bg-[#0a0a0f] overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(120,80,180,0.08)_0%,transparent_70%)] pointer-events-none" />
            
            <ScrollStack
                useWindowScroll={true}
                itemDistance={120}
                itemScale={0.05}
                itemStackDistance={35}
                stackPosition="25%"
                scaleEndPosition="15%"
                baseScale={0.9}
                rotationAmount={2}
                blurAmount={1.5}
            >
                {cards.map((card, index) => (
                    <ScrollStackItem key={index}>
                        <div className="h-[400px] w-full bg-gradient-to-br from-[#1a1a2e] to-[#16213e] rounded-[30px] border border-white/10 p-8 flex flex-col justify-center items-center text-center shadow-[0_20px_60px_rgba(0,0,0,0.5)] backdrop-blur-sm">
                            <div className="text-6xl mb-6">{card.icon}</div>
                            <h2 className="text-3xl font-bold text-white mb-4">{card.title}</h2>
                            <p className="text-lg text-white/70 max-w-md">{card.description}</p>
                        </div>
                    </ScrollStackItem>
                ))}
            </ScrollStack>
        </section>
    );
}

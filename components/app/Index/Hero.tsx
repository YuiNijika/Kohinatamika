"use client";

import DotGrid from '../../bits/DotGrid';
import TrueFocus from '../../bits/TrueFocus';
import { Button } from '@/components/ui/button';

export default function IndexHero() {
    return (
        <section className="relative w-full min-h-screen bg-[#0a0a0f] overflow-hidden">
            {/* GridScan Background */}
            <div className="absolute inset-0 z-[1]">
                <DotGrid
                    dotSize={5}
                    gap={15}
                    baseColor="#271E37"
                    activeColor="#5227FF"
                    proximity={120}
                    shockRadius={250}
                    shockStrength={5}
                    resistance={750}
                    returnDuration={1.5}
                />
            </div>

            {/* Content Overlay */}
            <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 md:px-10 py-16 md:py-24">
                {/* Tag */}
                <div className="mb-6 px-5 py-2 bg-[rgba(255,159,252,0.15)] border border-[rgba(255,159,252,0.3)] rounded-full text-[#FF9FFC] text-sm font-medium backdrop-blur-md">
                    ✨ By YuiNijika
                </div>

                {/* Main Title */}
                <div className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-8 flex items-center justify-center">
                    <TrueFocus 
                        sentence="Kohinatamika"
                        manualMode={false}
                        blurAmount={5}
                        borderColor="#5227FF"
                        glowColor="rgba(82, 39, 255, 0.6)"
                        animationDuration={0.5}
                        pauseBetweenAnimations={1}
                    />
                </div>

                {/* Buttons */}
                <div className="flex flex-wrap gap-4 justify-center">
                    <Button
                        variant="default"
                        size="lg"
                        className="cursor-target rounded-full px-8 py-6 text-base font-semibold bg-white text-[#0a0a0f] hover:bg-white/90 hover:scale-105 hover:shadow-[0_10px_40px_rgba(255,255,255,0.3)] transition-all"
                        onClick={() => { window.open('https://space.bilibili.com/435502585', '_blank'); }}
                    >
                        Bilibili
                    </Button>

                    <Button
                        variant="outline"
                        size="lg"
                        className="cursor-target rounded-full px-8 py-6 text-base font-semibold bg-[rgba(255,159,252,0.2)] border-[rgba(255,159,252,0.3)] text-white backdrop-blur-md hover:bg-[rgba(255,159,252,0.3)] hover:scale-105 transition-all"
                        onClick={() => { window.open('https://github.com/YuiNijika', '_blank'); }}
                    >
                        GitHub
                    </Button>
                </div>
            </div>
        </section>
    );
}

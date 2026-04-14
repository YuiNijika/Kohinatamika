"use client";

import { backIn } from 'motion/react';
import LogoLoop from '../../bits/LogoLoop';
import { SiReact, SiNextdotjs, SiTypescript, SiTailwindcss } from 'react-icons/si';

const techLogos = [
    { node: <SiReact />, title: "React", href: "https://react.dev" },
    { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org" },
    { node: <SiTypescript />, title: "TypeScript", href: "https://www.typescriptlang.org" },
    { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
];

// Alternative with image sources
const imageLogos = [
    { src: "/images/luanshanit.jpg", alt: "Luanshanit", href: "https://luanshanit.com" },
    { src: "/images/zibll.webp", alt: "Zibll", href: "https://zibll.com" },
    { src: "/images/gtamodx.svg", alt: "Gtamodx", href: "https://gtamodx.com" },
    { src: "/images/miomoe.svg", alt: "Miomoe", href: "https://blog.miomoe.cn" },
];

function IndexLogoLoop() {
    return (
        <section className="relative w-full py-20 bg-[#0a0a0f] overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(120,80,180,0.1)_0%,transparent_70%)] pointer-events-none" />
            <LogoLoop
                logos={imageLogos}
                speed={100}
                direction="left"
                logoHeight={60}
                gap={60}
                hoverSpeed={0}
                fadeOut
            />
        </section>
    );
}

export default IndexLogoLoop;
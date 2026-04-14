"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import TargetCursor from '../bits/TargetCursor';
import SplashCursor from '../bits/SplashCursor';

export default function Navbar() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const title = 'Kohinatamika';

  const navItems = [
    { name: 'Preview', path: '/', icon: '👁' },
    { name: 'Code', path: '/code', icon: '</>' },
    { name: 'Components', path: '/components', icon: '🧩' },
    { name: 'Templates', path: '/templates', icon: '📄' },
  ];

  return (
    <>
      <TargetCursor
        spinDuration={2}
        hideDefaultCursor
        parallaxOn
        hoverDuration={0.2}
      />
      
      {/* Desktop Navbar */}
      <nav className="fixed top-5 left-1/2 -translate-x-1/2 z-[100] px-2 py-2 bg-[rgba(30,30,40,0.8)] backdrop-blur-xl border border-white/10 rounded-full shadow-[0_4px_24px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.05)] flex items-center gap-1 hidden md:flex">
        <div className="px-4 py-2 text-white text-[15px] font-bold font-sans flex items-center gap-2 whitespace-nowrap">
          <img src="/images/logo.svg" className='w-5 h-5' alt="Kohinatamika" />
          {title}
        </div>

        {navItems.map((item) => (
          <Link
            key={item.path}
            href={item.path}
            className={`px-4 py-2 text-white text-sm font-medium rounded-full transition-all font-sans flex items-center gap-1.5 whitespace-nowrap ${pathname === item.path ? 'bg-purple-500/30 border-purple-500/50 shadow-[0_2px_8px_rgba(168,85,247,0.3)]' : 'bg-transparent border-transparent hover:bg-white/10'}`}
          >
            <span>{item.icon}</span>
            {item.name}
          </Link>
        ))}
      </nav>

      {/* Mobile Navbar */}
      <nav className="fixed top-3 md:top-5 left-1/2 -translate-x-1/2 z-[100] px-2 py-2 bg-[rgba(30,30,40,0.8)] backdrop-blur-xl border border-white/10 rounded-full shadow-[0_4px_24px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.05)] flex items-center gap-1 md:hidden">
        <div className="px-4 py-2 text-white text-[15px] font-bold font-sans flex items-center gap-2 whitespace-nowrap">
          <img src="/images/logo.svg" className='w-5 h-5' alt="Kohinatamika" />
          {title}
        </div>
        <button
          className="p-2 w-9 h-9 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-sm text-white hover:bg-white/10 transition-all"
          onClick={() => setDrawerOpen(true)}
        >
          ☰
        </button>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 bg-black/70 backdrop-blur-sm z-[102] transition-opacity duration-300 ${drawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setDrawerOpen(false)}
      />

      <div className={`fixed top-0 right-0 w-[min(320px,85vw)] h-screen bg-[rgba(20,20,30,0.98)] backdrop-blur-3xl border-l border-white/10 z-[103] px-6 py-6 flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] shadow-[-10px_0_40px_rgba(0,0,0,0.5)] overflow-y-auto ${drawerOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex justify-between items-center mb-8 pb-5 border-b border-white/10">
          <div className="px-4 py-2 text-white text-[15px] font-bold font-sans flex items-center gap-2">
            <span>🍊</span>
            {title}
          </div>
          <button
            className="w-9 h-9 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-white text-lg"
            onClick={() => setDrawerOpen(false)}
          >
            ✕
          </button>
        </div>

        <div className="flex flex-col gap-2 flex-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              className={`px-4 py-3.5 text-white text-base font-medium rounded-xl transition-all font-sans flex items-center gap-3 ${pathname === item.path ? 'bg-purple-500/20 border-purple-500/40' : 'bg-transparent border-transparent hover:bg-white/10'}`}
              onClick={() => setDrawerOpen(false)}
            >
              <span className="text-xl">{item.icon}</span>
              {item.name}
            </Link>
          ))}
        </div>

        <div className="pt-5 border-t border-white/10 flex flex-col gap-3">
          <button className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm font-medium flex items-center justify-center gap-2">♥ Like</button>
          <button className="px-4 py-3 bg-gradient-to-br from-purple-500/30 to-purple-500/10 border border-purple-500/40 rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-2">💡 Contribute</button>
        </div>
      </div>
    </>
  );
}

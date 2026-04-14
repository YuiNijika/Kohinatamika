"use client";

export default function Footer() {
  const title = 'Kohinatamika';
  const footerLinks = ['Components', 'Templates', 'Discord', 'GitHub'];

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-[100] px-6 py-4 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex justify-between items-center gap-4">
      <div className="flex items-center gap-2">
        <img src="/images/logo.svg" className='w-4 h-4' alt="Kohinatamika" />
        <span className="text-white text-sm font-medium">{title}</span>
      </div>
      
      <div className="hidden md:flex gap-6 items-center">
        {footerLinks.map((link) => (
          <a key={link} href="#" className="text-white/50 text-[13px] font-medium hover:text-white transition-colors whitespace-nowrap">
            {link}
          </a>
        ))}
      </div>
      
      <button className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white text-[13px] font-medium whitespace-nowrap backdrop-blur-md hover:bg-white/15 hover:-translate-y-px transition-all">
        ⭐ Star on GitHub
      </button>
    </footer>
  );
}

import { useEffect, useState } from 'react';
import { cn } from '../lib/utils';
import { ArrowRight } from '@phosphor-icons/react';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            className={cn(
                "fixed top-6 left-1/2 -translate-x-1/2 z-[100] transition-all duration-500 rounded-[2rem] px-6 py-3 flex items-center justify-between gap-12 w-[90%] max-w-5xl",
                scrolled
                    ? "bg-[#040910]/60 backdrop-blur-xl border border-white/5 shadow-2xl"
                    : "bg-transparent border-transparent"
            )}
        >
            <a href="/" className="flex items-center group">
                <img src="/logo.svg" alt="Flowsly" className="h-6 w-auto brightness-0 invert opacity-90 group-hover:opacity-100 transition-opacity" />
            </a>

            <div className="hidden md:flex items-center gap-8 text-sm font-sans font-medium text-[#E8E8ED]/70">
                <a href="/#features" className="hover:text-white transition-colors">Features</a>
                <a href="/#protocol" className="hover:text-white transition-colors">How it Works</a>
                <a href="/#pricing" className="hover:text-white transition-colors">Pricing</a>
                <a href="/#contact" className="hover:text-white transition-colors">Contact</a>
            </div>
            <div className="flex items-center gap-6">
                <a href="https://app.flowsly.io" target="_blank" rel="noopener noreferrer" className="hidden sm:block text-sm font-sans font-bold text-[#E8E8ED]/80 hover:text-white transition-colors">
                    Login
                </a>
                <a href="/#pricing" className="group relative overflow-hidden rounded-full bg-[#E8E8ED] text-[#040910] px-5 py-2.5 text-sm font-sans font-bold transition-transform hover:scale-105 active:scale-95 inline-block">
                    <span className="relative z-10 flex items-center gap-2">
                        Get Started
                        <ArrowRight weight="bold" className="group-hover:translate-x-1 transition-transform" />
                    </span>
                </a>
            </div>
        </nav>
    );
}

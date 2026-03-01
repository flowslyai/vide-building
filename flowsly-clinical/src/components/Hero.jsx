import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ParticleSystem } from '../lib/canvas';

export default function Hero() {
    const canvasRef = useRef(null);
    const textRef = useRef(null);

    useEffect(() => {
        // Canvas setup
        let ps;
        if (canvasRef.current) {
            const parent = canvasRef.current.parentElement;
            canvasRef.current.width = parent.clientWidth;
            canvasRef.current.height = parent.clientHeight;

            ps = new ParticleSystem(canvasRef.current);

            const resize = () => {
                const parent = canvasRef.current.parentElement;
                ps.updateSize(parent.clientWidth, parent.clientHeight);
            };

            window.addEventListener('resize', resize);
            ps.start();
        }

        // GSAP Animation
        let ctx = gsap.context(() => {
            const elements = textRef.current.querySelectorAll('.hero-reveal');
            gsap.fromTo(elements,
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, duration: 1.2, stagger: 0.15, ease: "power3.out", delay: 0.2 }
            );
        }, textRef);

        return () => {
            if (ps) {
                window.removeEventListener('resize', () => ps.updateSize());
                ps.destroy();
            }
            ctx.revert();
        };
    }, []);

    return (
        <section className="relative min-h-[100dvh] pt-24 px-6 md:px-12 lg:px-24 flex justify-center border-b border-white/5 overflow-hidden">
            {/* Constrained layout for typography */}
            <div className="w-full max-w-7xl mx-auto flex relative z-10 h-full">
                <div ref={textRef} className="flex-1 flex flex-col justify-center w-full md:w-[60%] lg:w-1/2 pt-16 pb-24 md:pr-12 z-20">
                    <div className="max-w-xl">
                        <h1 className="hero-reveal text-5xl md:text-7xl lg:text-8xl font-sans font-bold tracking-tighter leading-[1] text-[#E8E8ED]">
                            Organize Your <br />
                            <span className="font-serif italic font-normal text-6xl md:text-8xl lg:text-9xl text-[#00D4FF] pr-4">Business.</span>
                        </h1>

                        <p className="hero-reveal mt-8 text-lg font-sans text-[#E8E8ED]/60 leading-relaxed max-w-md">
                            The simple CRM designed to eliminate mess, automatically follow up with leads, and help you close more deals without the headache.
                        </p>

                        <div className="hero-reveal mt-12 flex items-center gap-6">
                            <a href="/#pricing" className="group relative overflow-hidden rounded-full bg-[#00D4FF] text-[#040910] px-8 py-4 text-sm font-sans font-bold transition-transform hover:scale-105 active:scale-[0.98] inline-block">
                                <span className="relative z-10 flex items-center gap-2">
                                    Get Started
                                </span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Pane - Generative Canvas (Absolute to viewport right) */}
            <div className="absolute inset-0 z-0 flex justify-end pointer-events-none">
                <div className="w-full md:w-1/2 relative h-[50vh] md:h-full">
                    <div className="absolute inset-0 bg-gradient-to-r from-[#040910] via-[#040910]/80 to-transparent z-10 hidden md:block w-1/3" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#040910] via-[#040910]/80 to-transparent z-10 md:hidden h-1/3 bottom-0 top-auto" />
                    <canvas
                        ref={canvasRef}
                        className="absolute inset-0 w-full h-full"
                        style={{ mixBlendMode: 'screen' }}
                    />
                    <svg className="absolute inset-0 w-full h-full z-10 opacity-10">
                        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#E8E8ED" strokeWidth="0.5" />
                        </pattern>
                        <rect width="100%" height="100%" fill="url(#grid)" />
                    </svg>
                </div>
            </div>
        </section>
    );
}

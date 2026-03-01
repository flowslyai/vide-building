import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Quote() {
    const textRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            const words = document.querySelectorAll('.quote-word');
            const textContainer = document.querySelector('.quote-text');

            gsap.fromTo(words,
                { opacity: 0, y: 20 },
                {
                    opacity: 1,
                    y: 0,
                    stagger: 0.1,
                    duration: 1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: textRef.current,
                        start: "top 70%",
                        end: "bottom 80%",
                        scrub: 1,
                    }
                }
            );

            gsap.to('.quote-color-word', {
                color: "#00D4FF", // Light Blue Cyan
                stagger: 0.1,
                ease: "none",
                scrollTrigger: {
                    trigger: textContainer,
                    start: "top 85%", // Starts colorizing when text hits 85% viewport height
                    end: "bottom 50%",
                    scrub: 1,
                }
            })
        }, textRef);

        return () => ctx.revert();
    }, []);

    const text1 = "Your business shouldn't rely on memory.".split(" ");
    const text2 = "It should rely on systems.".split(" ");

    return (
        <section className="relative min-h-[60vh] flex items-center justify-center bg-[#040910] overflow-hidden py-32 border-b border-white/5">
            {/* Procedural Grid Background - Flipped */}
            <div className="absolute inset-0 z-0 opacity-10" style={{ perspective: '1000px' }}>
                <div className="absolute inset-x-0 top-0 h-[200%] origin-top" style={{ transform: 'rotateX(-75deg)' }}>
                    <svg width="100%" height="100%">
                        <pattern id="qt-grid" width="80" height="80" patternUnits="userSpaceOnUse">
                            <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#00D4FF" strokeWidth="0.5" className="opacity-30" />
                        </pattern>
                        <rect width="100%" height="100%" fill="url(#qt-grid)" />
                    </svg>
                </div>
                <div className="absolute inset-0 bg-gradient-to-b from-[#040910] to-transparent via-[#040910]/80" />
            </div>

            <div ref={textRef} className="relative z-10 max-w-5xl mx-auto px-6 text-center">
                <h2 className="text-4xl md:text-5xl lg:text-7xl font-sans font-medium text-[#E8E8ED]/40 flex flex-wrap justify-center gap-x-4 gap-y-2 mb-8">
                    {text1.map((w, i) => (
                        <span key={i} className="quote-word opacity-0 block">{w}</span>
                    ))}
                </h2>
                <h2 className="quote-text text-5xl md:text-7xl lg:text-9xl font-serif italic text-[#E8E8ED] flex flex-wrap justify-center gap-x-6 gap-y-2">
                    {text2.map((w, i) => (
                        <span key={i} className={`quote-word opacity-0 block quote-color-word transition-colors duration-300`}>{w}</span>
                    ))}
                </h2>
            </div>
        </section>
    );
}

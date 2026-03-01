import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Philosophy() {
    const textRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            const words = document.querySelectorAll('.phil-word');
            const text2Container = document.querySelector('.phil-text-2');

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

            gsap.to('.phil-color-word', {
                color: "#00D4FF", // Light Blue Cyan
                stagger: 0.1,
                ease: "none",
                scrollTrigger: {
                    trigger: text2Container,
                    start: "top 85%", // Starts colorizing when text hits 85% viewport height
                    end: "bottom 50%",
                    scrub: 1,
                }
            })
        }, textRef);

        return () => ctx.revert();
    }, []);

    const text1 = "Stop fighting with complicated software.".split(" ");
    const text2 = "Start closing more deals.".split(" ");

    return (
        <section id="philosophy" className="relative min-h-[80vh] flex items-center justify-center bg-[#040910] overflow-hidden py-32 border-b border-white/5">
            {/* Procedural Grid Background */}
            <div className="absolute inset-0 z-0 opacity-20" style={{ perspective: '1000px' }}>
                <div className="absolute inset-x-0 bottom-0 h-[200%] origin-bottom" style={{ transform: 'rotateX(75deg)' }}>
                    <svg width="100%" height="100%">
                        <pattern id="ph-grid" width="80" height="80" patternUnits="userSpaceOnUse">
                            <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#00D4FF" strokeWidth="0.5" className="opacity-30" />
                        </pattern>
                        <rect width="100%" height="100%" fill="url(#ph-grid)" />
                    </svg>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#040910] to-transparent via-[#040910]/80" />
            </div>

            <div ref={textRef} className="relative z-10 max-w-5xl mx-auto px-6 text-center">
                <h2 className="text-4xl md:text-5xl lg:text-7xl font-sans font-medium text-[#E8E8ED]/40 flex flex-wrap justify-center gap-x-4 gap-y-2 mb-8">
                    {text1.map((w, i) => (
                        <span key={i} className="phil-word opacity-0 block">{w}</span>
                    ))}
                </h2>
                <h2 className="phil-text-2 text-5xl md:text-7xl lg:text-9xl font-serif italic text-[#E8E8ED] flex flex-wrap justify-center gap-x-6 gap-y-2">
                    {text2.map((w, i) => (
                        <span key={i} className={`phil-word opacity-0 block ${w === "closing" || w === "more" || w === "deals." ? 'phil-color-word transition-colors duration-300' : ''}`}>{w}</span>
                    ))}
                </h2>
            </div>
        </section>
    );
}

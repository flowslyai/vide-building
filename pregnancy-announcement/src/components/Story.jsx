import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useMemo } from 'react';

function usePregnancyAge(startDate) {
    return useMemo(() => {
        // Parse the YYYY-MM-DD string into a local UTC midnight to avoid Timezone/DST offsets
        const [year, month, day] = startDate.split('-').map(Number);
        const startUTC = Date.UTC(year, month - 1, day);
        
        const now = new Date();
        const nowUTC = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
        
        const totalDays = Math.floor((nowUTC - startUTC) / (1000 * 60 * 60 * 24));
        const weeks = Math.floor(totalDays / 7);
        const days = totalDays % 7;
        return { weeks, days, totalDays };
    }, [startDate]);
}

export default function Story() {
    const containerRef = useRef(null);
    const { weeks, days } = usePregnancyAge('2026-01-08'); // Assuming 2026 due to Oct 2026 due date

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const scale1 = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
    const opacity1 = useTransform(scrollYProgress, [0, 1], [1, 0.4]);

    const ageLabel = days === 0
        ? `${weeks} semana${weeks !== 1 ? 's' : ''}`
        : `${weeks} sem. ${days} día${days !== 1 ? 's' : ''}`;

    return (
        <section ref={containerRef} className="relative bg-[var(--color-charcoal)] text-[var(--color-cream)] w-full pb-[10vh]">

            <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#FDF4E3_1px,transparent_1px),linear-gradient(to_bottom,#FDF4E3_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

            <div className="h-[200vh] w-full relative">

                {/* Card 1 */}
                <motion.div
                    style={{ scale: scale1, opacity: opacity1 }}
                    className="sticky top-0 h-[100dvh] w-full flex flex-col items-center justify-center p-4 md:p-6"
                >
                    <div className="w-full max-w-4xl aspect-square md:aspect-[2/1] bg-[var(--color-cream)] text-[var(--color-charcoal)] rounded-[2.5rem] md:rounded-[3rem] p-8 md:p-12 flex flex-col items-center justify-center text-center shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] relative overflow-hidden">
                        <div className="absolute inset-0 border border-[var(--color-charcoal)]/10 rounded-[2.5rem] md:rounded-[3rem] pointer-events-none" />

                        <span className="font-mono text-xs tracking-widest uppercase text-[var(--color-charcoal)]/80 mb-6 md:mb-8 block font-semibold">
                            Tiene
                        </span>
                        <h2 className="text-5xl md:text-7xl font-sans font-bold tracking-tight mb-4 max-w-xl leading-tight text-[#c8a2c8]">
                            {ageLabel}
                        </h2>
                        <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-[var(--color-charcoal)]/20 to-transparent mt-8 md:mt-10" />
                    </div>
                </motion.div>

                {/* Card 2 */}
                <motion.div
                    className="sticky top-0 h-[100dvh] w-full flex flex-col items-center justify-center p-4 md:p-6"
                >
                    <div className="w-full max-w-4xl aspect-square md:aspect-[2/1] bg-[var(--color-moss)] text-[var(--color-charcoal)] rounded-[2.5rem] md:rounded-[3rem] p-8 md:p-12 flex flex-col items-center justify-center text-center shadow-[0_30px_60px_-15px_rgba(0,0,0,0.6)] relative overflow-hidden">
                        <div className="absolute inset-0 border border-[var(--color-charcoal)]/10 rounded-[2.5rem] md:rounded-[3rem] pointer-events-none" />

                        <span className="font-mono text-xs tracking-widest uppercase text-[var(--color-charcoal)]/80 mb-6 md:mb-8 block font-semibold">
                            Llega en
                        </span>
                        <h2 className="text-4xl md:text-6xl font-sans tracking-tight mb-2 text-white drop-shadow-sm">
                            Octubre
                        </h2>
                        <h3 className="text-6xl md:text-9xl font-serif italic text-[var(--color-charcoal)] mt-4">
                            2026
                        </h3>
                    </div>
                </motion.div>

            </div>

        </section>
    );
}

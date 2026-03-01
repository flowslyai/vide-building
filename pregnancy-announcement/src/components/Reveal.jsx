import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import confetti from 'canvas-confetti';

export default function Reveal() {
    const [isRevealed, setIsRevealed] = useState(false);

    const handleReveal = () => {
        setIsRevealed(true);

        const duration = 3 * 1000;
        const end = Date.now() + duration;

        // Elegant palette colors (Lilac, Cream, Soft Gold)
        const colors = ['#B6A6E0', '#FFFBF2', '#D4AF37'];

        // Elegant, slow-falling "gold leaf & petals" effect
        (function frame() {
            confetti({
                particleCount: 3,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: colors,
                ticks: 300,        // Lasts longer on screen
                gravity: 0.5,      // Falls slower
                scalar: 0.8,       // Slightly smaller particles
                shapes: ['circle', 'square'] // Cleaner shapes
            });
            confetti({
                particleCount: 3,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: colors,
                ticks: 300,
                gravity: 0.5,
                scalar: 0.8,
                shapes: ['circle', 'square']
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        }());
    };

    return (
        <section className="relative min-h-[100dvh] bg-[var(--color-cream)] flex flex-col items-center justify-center p-6 overflow-hidden">

            {/* The Central Bento Container */}
            <motion.div
                className="relative w-full max-w-lg aspect-[4/5] md:aspect-square bg-white rounded-[2.5rem] shadow-[0_20px_60px_-15px_rgba(46,64,54,0.15)] overflow-hidden"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, type: "spring", stiffness: 100, damping: 20 }}
            >

                {/* Pre-reveal Overlay */}
                <AnimatePresence>
                    {!isRevealed && (
                        <motion.div
                            className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[var(--color-cream)] border-2 border-[var(--color-moss)]/10 rounded-[2.5rem]"
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <motion.button
                                onClick={handleReveal}
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.98, y: 1 }}
                                className="group relative px-10 py-5 bg-[var(--color-moss)] text-[var(--color-cream)] rounded-full overflow-hidden shadow-lg"
                            >
                                {/* Button Inner Shine */}
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out" />

                                <span className="relative font-sans font-semibold tracking-widest text-lg uppercase">
                                    CONOCEL@
                                </span>
                            </motion.button>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Revealed Content (Image + Signature) */}
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-between p-8 bg-white">
                    <div className="w-full h-full relative rounded-2xl overflow-hidden shadow-[inset_0_1px_4px_rgba(0,0,0,0.1)]">
                        <img
                            src="https://cdn.shopify.com/s/files/1/0844/8910/9834/files/ecography.jpg?v=1772218007"
                            alt="Ecografía de 7 semanas"
                            className="w-full h-full object-cover transition-all duration-1000"
                        />
                        {/* Liquid Glass Edge */}
                        <div className="absolute inset-0 border border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] pointer-events-none rounded-2xl" />
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isRevealed ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.6, duration: 0.8 }}
                        className="w-full mt-6 text-center"
                    >
                        <p className="font-serif italic text-2xl text-[var(--color-moss)]">
                            Carla & Dani
                        </p>
                    </motion.div>
                </div>

            </motion.div>

        </section>
    );
}

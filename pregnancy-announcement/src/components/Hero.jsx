import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex flex-col justify-center px-6 md:px-12 w-full max-w-7xl mx-auto overflow-hidden">

      {/* Decorative Blur blob */}
      <div className="absolute top-1/4 -right-1/4 w-96 h-96 bg-[var(--color-clay)] rounded-full mix-blend-multiply filter blur-[100px] opacity-20 pointer-events-none" />

      <div className="z-10 w-full max-w-4xl flex flex-col items-start pt-20">

        {/* Headline */}
        <h1 className="flex flex-col gap-2">
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-6xl lg:text-7xl font-sans font-medium tracking-tight text-[var(--color-charcoal)]"
          >
            Prepárense que
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif italic font-light text-[var(--color-moss)] mt-2"
          >
            viene otr@.
          </motion.span>
        </h1>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-12 left-6 md:left-12 flex flex-col items-center gap-4"
        >
          <span className="font-mono text-[10px] tracking-widest uppercase text-[var(--color-moss)] [writing-mode:vertical-rl] rotate-180">
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-[1px] h-12 bg-gradient-to-b from-[var(--color-moss)] to-transparent"
          />
        </motion.div>

      </div>
    </section>
  );
}

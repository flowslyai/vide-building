import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Database, Lightning, ChartLineUp, CursorClick, CheckCircle } from '@phosphor-icons/react';
import { cn } from '../lib/utils';

// --- Card 1: Diagnostic Shuffler --- //
const leads = [
    { id: 1, name: "Enterprise Acc.", status: "NEW", color: "#00D4FF" },
    { id: 2, name: "Acme Corp Lead", status: "REPLIED", color: "#E8E8ED" },
    { id: 3, name: "Stark Ind.", status: "BOOKED", color: "#E8E8ED" },
];

function DiagnosticShuffler() {
    const [cards, setCards] = useState(leads);

    useEffect(() => {
        const interval = setInterval(() => {
            setCards(prev => {
                const newArr = [...prev];
                const last = newArr.pop();
                newArr.unshift(last);
                return newArr;
            });
        }, 2500);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative h-48 w-full flex items-center justify-center perspective-1000">
            <AnimatePresence mode="popLayout">
                {cards.map((card, i) => (
                    <motion.div
                        key={card.id}
                        layout
                        initial={{ opacity: 0, scale: 0.8, y: 40 }}
                        animate={{
                            opacity: 1 - i * 0.2,
                            scale: 1 - i * 0.05,
                            y: i * 15,
                            zIndex: 10 - i
                        }}
                        exit={{ opacity: 0, scale: 0.8, y: -40 }}
                        transition={{ type: "spring", stiffness: 100, damping: 20 }}
                        className="absolute w-64 h-24 bg-[#0B1220] border border-white/10 rounded-xl p-4 flex flex-col justify-between shadow-2xl"
                    >
                        <div className="flex justify-between items-center">
                            <span className="font-mono text-[10px] text-[#E8E8ED]/50 tracking-wider">NEW_LEAD_{card.id}</span>
                            <span className="font-mono text-[10px] font-bold" style={{ color: card.color }}>{card.status}</span>
                        </div>
                        <div className="font-sans font-medium text-[#E8E8ED] flex items-center gap-2">
                            <Database size={16} className="text-[#00D4FF]" />
                            {card.name}
                        </div>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
}

// --- Card 2: Telemetry Typewriter --- //
const telemetryLines = [
    "> NEW LEADS DETECTED: 42",
    "> SENDING INTRO TEXT MESSAGE...",
    "> BOOKING APPOINTMENTS...",
    "> TASKS FINISHED. TIME SAVED: 4.2H",
    "> WAITING FOR NEXT INQUIRY..."
];

function TelemetryTypewriter() {
    const [lines, setLines] = useState([]);
    const [currentLineIdx, setCurrentLineIdx] = useState(0);
    const [charIdx, setCharIdx] = useState(0);

    useEffect(() => {
        if (currentLineIdx >= telemetryLines.length) {
            setTimeout(() => {
                setLines([]);
                setCurrentLineIdx(0);
                setCharIdx(0);
            }, 3000);
            return;
        }

        const currentString = telemetryLines[currentLineIdx];

        if (charIdx < currentString.length) {
            const timeout = setTimeout(() => {
                setLines(prev => {
                    const newLines = [...prev];
                    if (newLines[currentLineIdx] === undefined) {
                        newLines[currentLineIdx] = "";
                    }
                    newLines[currentLineIdx] += currentString.charAt(charIdx);
                    return newLines;
                });
                setCharIdx(c => c + 1);
            }, Math.random() * 30 + 20); // typing speed
            return () => clearTimeout(timeout);
        } else {
            const timeout = setTimeout(() => {
                setCurrentLineIdx(i => i + 1);
                setCharIdx(0);
            }, 800);
            return () => clearTimeout(timeout);
        }
    }, [currentLineIdx, charIdx]);

    return (
        <div className="h-48 w-full bg-[#040910]/80 rounded-xl border border-white/5 p-4 overflow-hidden relative tech-bracket">
            <div className="absolute top-3 right-3 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
                <span className="font-mono text-[9px] text-[#E8E8ED]/40 tracking-widest">LIVE</span>
            </div>
            <div className="font-mono text-xs text-[#E8E8ED]/80 leading-relaxed mt-4 flex flex-col gap-1">
                {lines.map((l, i) => (
                    <div key={i} className={i === 3 ? "text-[#00D4FF]" : ""}>{l}</div>
                ))}
                {currentLineIdx < telemetryLines.length && (
                    <div className="animate-pulse w-2 h-3 bg-[#E8E8ED]/60 mt-1 inline-block"></div>
                )}
            </div>
        </div>
    );
}

// --- Card 3: Cursor Protocol --- //
function CursorProtocol() {
    return (
        <div className="relative h-48 w-full bg-[#0B1220] rounded-xl border border-white/5 p-4 overflow-hidden flex items-center justify-center">
            <motion.div
                className="w-48 h-32 border border-white/10 rounded-lg p-3 bg-[#040910] flex flex-col gap-2 relative z-10"
            >
                <div className="flex justify-between items-center text-[10px] font-mono text-[#E8E8ED]/50 border-b border-white/10 pb-2">
                    <span>MONTHLY_NEW_CUSTOMERS</span>
                    <ChartLineUp size={14} className="text-[#00D4FF]" />
                </div>
                <div className="flex-1 flex items-end gap-2 pt-2">
                    <motion.div initial={{ height: "20%" }} animate={{ height: "60%" }} transition={{ repeat: Infinity, repeatType: "reverse", duration: 2, delay: 0 }} className="w-1/3 bg-white/10 rounded-t-sm" />
                    <motion.div initial={{ height: "40%" }} animate={{ height: "80%" }} transition={{ repeat: Infinity, repeatType: "reverse", duration: 2, delay: 0.2 }} className="w-1/3 bg-white/10 rounded-t-sm" />
                    <motion.div initial={{ height: "30%" }} animate={{ height: "95%" }} transition={{ repeat: Infinity, repeatType: "reverse", duration: 2, delay: 0.4 }} className="w-1/3 bg-[#00D4FF] rounded-t-sm relative">
                        <motion.div
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 1, duration: 0.5, type: "spring" }}
                            className="absolute -top-6 -right-4 bg-white text-black text-[9px] font-bold px-1.5 py-0.5 rounded"
                        >
                            +47.2%
                        </motion.div>
                    </motion.div>
                </div>
            </motion.div>

            {/* SVG Cursor */}
            <motion.div
                initial={{ x: 100, y: 100, opacity: 0 }}
                animate={{
                    x: [100, 20, 40, 100],
                    y: [100, 10, 30, 100],
                    opacity: [0, 1, 1, 0]
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute z-20"
                style={{ width: '24px', height: '24px' }}
            >
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5.5 3.21V20.8C5.5 21.45 6.27 21.78 6.74 21.33L11.43 16.85L15.34 23.57C15.65 24.1 16.34 24.28 16.87 23.97L19.06 22.7C19.59 22.39 19.77 21.7 19.46 21.17L15.68 14.68H20.3C20.95 14.68 21.3 13.9 20.85 13.43L6.92 2.68C6.41 2.29 5.5 2.66 5.5 3.21Z" fill="#E8E8ED" stroke="#040910" strokeWidth="1.5" />
                </svg>
                <motion.div
                    animate={{ scale: [1, 1.5, 1], opacity: [0, 0.5, 0] }}
                    transition={{ duration: 4, repeat: Infinity, times: [0, 0.5, 1] }}
                    className="absolute top-0 left-0 w-8 h-8 -ml-3 -mt-3 bg-white/20 rounded-full z-[-1]"
                />
            </motion.div>
        </div>
    );
}

// --- Main Features Section --- //
export default function Features() {
    return (
        <section id="features" className="py-32 px-6 md:px-12 lg:px-24 bg-[#040910] border-b border-white/5 relative z-10 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="mb-20 text-center md:text-left"
                >
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-sans font-bold text-[#E8E8ED] tracking-tight">
                        Tools that <span className="font-serif italic text-[#00D4FF] font-normal">work for you.</span>
                    </h2>
                    <p className="mt-6 text-lg text-[#E8E8ED]/60 font-sans max-w-xl">
                        Simple systems that handle the boring work so you can focus on growing your business.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Card 1 */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                        className="bg-[#0B1220]/30 rounded-[2rem] p-8 border border-white/5 shadow-2xl backdrop-blur-sm group"
                    >
                        <div className="mb-8">
                            <DiagnosticShuffler />
                        </div>
                        <h3 className="text-xl font-sans font-bold text-[#E8E8ED] mb-3 group-hover:text-white transition-colors">Convert Every Lead</h3>
                        <p className="font-sans text-[#E8E8ED]/50 leading-relaxed text-sm">
                            Make sure every new inquiry is saved, organized, and automatically receives a friendly follow-up message so they don't slip away.
                        </p>
                    </motion.div>

                    {/* Card 2 */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="bg-[#0B1220]/30 rounded-[2rem] p-8 border border-white/5 shadow-2xl backdrop-blur-sm group"
                    >
                        <div className="mb-8">
                            <TelemetryTypewriter />
                        </div>
                        <h3 className="text-xl font-sans font-bold text-[#E8E8ED] mb-3 group-hover:text-white transition-colors">Save Time on Admin</h3>
                        <p className="font-sans text-[#E8E8ED]/50 leading-relaxed text-sm">
                            Let the system handle repetitive tasks like scheduling and reminders. Get your hours back so you can actually talk to customers.
                        </p>
                    </motion.div>

                    {/* Card 3 */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="bg-[#0B1220]/30 rounded-[2rem] p-8 border border-white/5 shadow-2xl backdrop-blur-sm group"
                    >
                        <div className="mb-8">
                            <CursorProtocol />
                        </div>
                        <h3 className="text-xl font-sans font-bold text-[#E8E8ED] mb-3 group-hover:text-white transition-colors">See What Works</h3>
                        <p className="font-sans text-[#E8E8ED]/50 leading-relaxed text-sm">
                            Easy-to-read reports. See exactly how many leads are turning into paying customers without any confusing math.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

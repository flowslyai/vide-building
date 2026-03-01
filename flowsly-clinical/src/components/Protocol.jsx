import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
gsap.registerPlugin(ScrollTrigger);

const OrganizeAnimation = () => (
    <div className="relative w-[280px] sm:w-[300px] h-[220px] sm:h-[240px] border border-white/10 rounded-[1rem] bg-[#020408] p-4 font-mono text-[9px] sm:text-[10px] flex flex-col overflow-hidden shadow-[inset_0_0_30px_rgba(0,0,0,1)] text-[#8A8F98]">
        {/* Header */}
        <div className="flex justify-between items-center border-b border-white/5 pb-2 mb-3 z-20 relative">
            <span className="tracking-widest capitalize md:uppercase">DATA_INGESTION_PIPELINE</span>
            <div className="flex gap-2">
                <span className="text-[#00D4FF] bg-[#00D4FF]/10 px-1 border border-[#00D4FF]/20 rounded flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#00D4FF] animate-pulse" />
                    SYNCING
                </span>
            </div>
        </div>

        <div className="flex-1 relative z-10 w-full flex items-center">
            {/* SVG Connecting Splines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" preserveAspectRatio="none">
                <path id="path1" d="M 60 40 C 120 40, 150 90, 180 90" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="2" />
                <path id="path2" d="M 60 90 C 120 90, 150 90, 180 90" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="2" />
                <path id="path3" d="M 60 140 C 120 140, 150 90, 180 90" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="2" />

                <motion.circle r="3" fill="#00D4FF" initial={{ offsetDistance: "0%" }} animate={{ offsetDistance: "100%", opacity: [0, 1, 1, 0] }} transition={{ duration: 2.5, ease: "linear", repeat: Infinity }} style={{ offsetPath: "path('M 60 40 C 120 40, 150 90, 180 90')" }} />
                <motion.circle r="3" fill="#00D4FF" initial={{ offsetDistance: "0%" }} animate={{ offsetDistance: "100%", opacity: [0, 1, 1, 0] }} transition={{ duration: 2.5, ease: "linear", repeat: Infinity, delay: 0.8 }} style={{ offsetPath: "path('M 60 90 C 120 90, 150 90, 180 90')" }} />
                <motion.circle r="3" fill="#00D4FF" initial={{ offsetDistance: "0%" }} animate={{ offsetDistance: "100%", opacity: [0, 1, 1, 0] }} transition={{ duration: 2.5, ease: "linear", repeat: Infinity, delay: 1.6 }} style={{ offsetPath: "path('M 60 140 C 120 140, 150 90, 180 90')" }} />
            </svg>

            {/* Source Nodes */}
            <div className="flex flex-col gap-6 justify-center w-[80px] z-10">
                <div className="bg-[#040910] border border-white/10 p-1.5 rounded text-center text-[7px] text-white/50 shadow-[0_0_10px_rgba(0,0,0,0.5)]">
                    [FB_GRAPH]
                </div>
                <div className="bg-[#040910] border border-white/10 p-1.5 rounded text-center text-[7px] text-white/50 shadow-[0_0_10px_rgba(0,0,0,0.5)]">
                    [WEB_HOOK]
                </div>
                <div className="bg-[#040910] border border-white/10 p-1.5 rounded text-center text-[7px] text-white/50 shadow-[0_0_10px_rgba(0,0,0,0.5)]">
                    [SMTP_IN]
                </div>
            </div>

            {/* Central DB Target */}
            <div className="ml-auto w-[110px] sm:w-[130px] z-10 h-full flex flex-col justify-center">
                <div className="bg-[#040910] border border-[#00D4FF]/20 rounded-lg p-3 relative overflow-hidden shadow-[0_0_20px_rgba(0,212,255,0.05)]">
                    <div className="text-[7px] sm:text-[8px] text-[#00D4FF] mb-2 truncate text-center">CENTRAL_CUSTOMER_DB</div>

                    <div className="h-[4px] w-full bg-white/5 rounded-full overflow-hidden mb-2">
                        <motion.div
                            className="h-full bg-[#00D4FF]"
                            initial={{ width: '40%' }}
                            animate={{ width: ['40%', '80%', '40%'] }}
                            transition={{ duration: 15, ease: "easeInOut", repeat: Infinity }}
                        />
                    </div>

                    <div className="flex justify-between items-end text-[7px] text-white/40">
                        <span>RECORDS</span>
                        <span className="text-white text-[9px]">4,892</span>
                    </div>

                    <motion.div
                        className="absolute inset-0 border-2 border-[#00D4FF] opacity-0 rounded-lg pointer-events-none"
                        animate={{ opacity: [0, 0.4, 0], scale: [1, 1.05, 1.1] }}
                        transition={{ duration: 2.5, ease: "easeOut", repeat: Infinity, delay: 2.3 }} // Timing syncs closely with packets arriving
                    />
                </div>
            </div>
        </div>
    </div>
);

const FollowUpAnimation = () => (
    <div className="relative w-[280px] sm:w-[300px] h-[220px] sm:h-[240px] border border-white/10 rounded-[1rem] bg-[#020408] p-4 font-mono text-[9px] sm:text-[10px] flex flex-col overflow-hidden shadow-[inset_0_0_30px_rgba(0,0,0,1)] text-[#8A8F98]">
        {/* Header */}
        <div className="flex justify-between items-center border-b border-white/5 pb-2 mb-3">
            <span className="tracking-widest">AUTO_RESPONSE_SEQUENCE</span>
            <span className="text-[#00D4FF]/60 px-1 rounded border border-[#00D4FF]/20 text-[8px]">RUNNING</span>
        </div>

        {/* Graph Area */}
        <div className="flex-1 relative mt-2">
            <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none">
                <path d="M 40 15 L 40 65 L 100 65" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="2" />
                <path d="M 100 65 L 100 100 L 170 100" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="2" />
                <path d="M 100 65 L 100 30 L 170 30" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="2" />

                <motion.path
                    d="M 40 15 L 40 65 L 100 65"
                    fill="none" stroke="#00D4FF" strokeWidth="2"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: [0, 1, 1, 0] }}
                    transition={{ duration: 3, ease: "linear", repeat: Infinity, times: [0, 0.3, 0.9, 1] }}
                />
                <motion.path
                    d="M 100 65 L 100 100 L 170 100"
                    fill="none" stroke="#00D4FF" strokeWidth="2"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: [0, 0, 1, 1] }}
                    transition={{ duration: 3, ease: "linear", repeat: Infinity, times: [0, 0.3, 0.6, 1] }}
                />
            </svg>

            <div className="absolute top-[0px] left-[5px] bg-[#040910] border border-white/10 px-2 py-1 rounded text-[7px] sm:text-[8px] text-white/70">
                [NEW_INQUIRY]
            </div>

            <div className="absolute top-[55px] left-[90px] bg-[#040910] border border-white/10 px-2 py-1 rounded text-[7px] sm:text-[8px]">
                is_business_hours()
            </div>

            <div className="absolute top-[20px] left-[175px] bg-[#040910] border border-white/10 px-2 py-1 rounded text-[7px] sm:text-[8px] text-white/30">
                [QUEUE_DELAY(1h)]
            </div>

            <div className="absolute top-[90px] left-[175px] bg-[#00D4FF]/10 border border-[#00D4FF]/40 px-2 py-1 rounded text-white text-[7px] sm:text-[8px] shadow-[0_0_15px_rgba(0,212,255,0.2)]">
                [DISPATCH_SMS]
                <motion.div className="absolute -inset-[1px] border border-[#00D4FF] rounded opacity-0" animate={{ opacity: [0, 1, 0] }} transition={{ duration: 1, repeat: Infinity, delay: 1.8 }} />
            </div>
        </div>

        {/* Terminal readout */}
        <div className="h-[36px] bg-[#040910] border border-white/5 rounded p-2 overflow-hidden text-[#00D4FF] text-[7px] sm:text-[8px] relative before:absolute before:inset-0 before:bg-gradient-to-b before:from-transparent before:to-[#040910] before:z-10 before:top-4">
            <motion.div animate={{ y: [0, -12, -24, -36] }} transition={{ duration: 3, ease: "steps(3)", repeat: Infinity }}>
                <div>&gt; Listening for inquiries...</div>
                <div>&gt; Lead id=402 detected.</div>
                <div>&gt; Routing based on condition...</div>
                <div>&gt; SMS dispatched to +1 (***) ***-**92</div>
            </motion.div>
        </div>
    </div>
);

const GrowAnimation = () => (
    <div className="relative w-[280px] sm:w-[300px] h-[220px] sm:h-[240px] border border-white/10 rounded-[1rem] bg-[#020408] p-4 font-mono text-[9px] sm:text-[10px] flex flex-col overflow-hidden shadow-[inset_0_0_30px_rgba(0,0,0,1)] text-[#8A8F98]">
        <div className="flex justify-between items-center border-b border-white/5 pb-2 mb-4">
            <span className="tracking-widest capitalize md:uppercase">ATTRIBUTION_MODEL</span>
            <span className="text-[7px] sm:text-[8px] text-white/40">LAST_7_DAYS</span>
        </div>

        <div className="flex-1 flex flex-col gap-3 relative z-10 w-full">
            {/* Meta Ads Row */}
            <div className="w-full">
                <div className="flex justify-between text-[8px] sm:text-[9px] mb-1">
                    <span className="text-white/80">META_CAMPAIGN_A</span>
                    <span className="text-[#00D4FF]">$4,250</span>
                </div>
                <div className="h-1.5 w-full bg-[#040910] rounded overflow-hidden border border-white/5">
                    <motion.div
                        className="h-full bg-[#00D4FF]"
                        initial={{ width: 0 }}
                        animate={{ width: '85%' }}
                        transition={{ duration: 1.5, ease: "circOut" }}
                    />
                </div>
            </div>

            {/* Google Search Row */}
            <div className="w-full">
                <div className="flex justify-between text-[8px] sm:text-[9px] mb-1">
                    <span className="text-white/60">GOOGLE_SEARCH</span>
                    <span className="text-white/80">$2,100</span>
                </div>
                <div className="h-1.5 w-full bg-[#040910] rounded overflow-hidden border border-white/5">
                    <motion.div
                        className="h-full bg-white/40"
                        initial={{ width: 0 }}
                        animate={{ width: '45%' }}
                        transition={{ duration: 1.5, ease: "circOut", delay: 0.2 }}
                    />
                </div>
            </div>

            {/* Organic Row */}
            <div className="w-full">
                <div className="flex justify-between text-[8px] sm:text-[9px] mb-1">
                    <span className="text-white/40">ORGANIC_SOCIAL</span>
                    <span className="text-white/60">$850</span>
                </div>
                <div className="h-1.5 w-full bg-[#040910] rounded overflow-hidden border border-white/5">
                    <motion.div
                        className="h-full bg-white/20"
                        initial={{ width: 0 }}
                        animate={{ width: '20%' }}
                        transition={{ duration: 1.5, ease: "circOut", delay: 0.4 }}
                    />
                </div>
            </div>
        </div>

        <div className="mt-auto pt-3 border-t border-white/5 flex justify-between items-end relative overflow-hidden">
            <div>
                <div className="text-[7px] sm:text-[8px] text-white/40 mb-1">TOTAL_ATTRIBUTED_REV</div>
                <div className="text-2xl text-white font-sans tracking-tight leading-none">
                    $7<span className="text-white/30 text-lg">,</span>200<span className="text-white/30 text-lg">.00</span>
                </div>
            </div>
            <motion.div
                className="absolute left-0 right-0 h-[30px] bg-gradient-to-b from-transparent via-[#00D4FF]/10 to-transparent pointer-events-none"
                animate={{ top: ['-30px', '60px'] }}
                transition={{ duration: 3, ease: "linear", repeat: Infinity }}
            />
        </div>
    </div>
);

const steps = [
    { id: "01", title: "ORGANIZE", desc: "Gather all your customer info from Facebook, emails, and your website into one simple central list." },
    { id: "02", title: "FOLLOW UP", desc: "Send text messages and emails automatically the second someone asks about your services." },
    { id: "03", title: "GROW", desc: "See exactly which ads and posts are bringing in the most money so you can do more of what works." }
];

export default function Protocol() {
    const containerRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            const cards = gsap.utils.toArray('.protocol-card');

            cards.forEach((card, i) => {
                if (i < cards.length - 1) {
                    gsap.to(card, {
                        scale: 0.9,
                        opacity: 0.3,
                        filter: "blur(10px)",
                        scrollTrigger: {
                            trigger: cards[i + 1],
                            start: "top 60%", // Wait until next card is entering frame
                            end: "top 120px",   // Finish fade when next card clicks into place
                            scrub: true,
                        }
                    });
                }
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="protocol" ref={containerRef} className="bg-[#040910] relative pb-[30vh]">
            <div className="pt-32 pb-16 text-center">
                <p className="text-3xl font-sans text-white max-w-2xl mx-auto">How it works.</p>
            </div>

            <div className="max-w-4xl mx-auto px-6 relative">
                {steps.map((step, i) => (
                    <div
                        key={step.id}
                        className={`protocol-card w-full h-[calc(100dvh-110px)] md:h-[75vh] bg-[#0B1220] border border-white/5 rounded-[2rem] p-6 sm:p-8 md:p-12 relative overflow-hidden shadow-2xl origin-top sticky top-[90px] md:top-[120px] z-10 flex flex-col ${i === steps.length - 1 ? 'mb-24' : 'mb-[50vh]'}`}
                    >
                        {/* Number */}
                        <div className="absolute top-6 left-6 sm:top-8 sm:left-8 md:top-12 md:left-12 z-20">
                            <span className="font-mono text-3xl md:text-4xl text-[#00D4FF] font-light">
                                {step.id}
                            </span>
                        </div>

                        {/* Main Content Area */}
                        <div className="w-full h-full flex flex-col md:flex-row md:items-end flex-grow pt-8 sm:pt-12 md:pt-0">
                            {/* Text side */}
                            <div className="w-full md:w-1/2 order-2 md:order-1 flex-none flex flex-col justify-end mt-auto relative z-10 pb-2 md:pb-4">
                                <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-sans font-bold text-white mb-2 sm:mb-4 tracking-tight uppercase">{step.title}</h3>
                                <p className="text-base sm:text-lg lg:text-2xl text-white/60 font-sans max-w-xl leading-relaxed">{step.desc}</p>
                            </div>

                            {/* Animation side */}
                            <div className="w-full md:w-1/2 order-1 md:order-2 flex-1 min-h-0 flex items-center justify-center md:justify-end pointer-events-none opacity-90 md:opacity-100 md:absolute md:inset-y-0 md:right-0 md:pr-12 z-0">
                                <div className="scale-[0.75] sm:scale-90 lg:scale-100 origin-center transition-transform">
                                    {i === 0 && <OrganizeAnimation />}
                                    {i === 1 && <FollowUpAnimation />}
                                    {i === 2 && <GrowAnimation />}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

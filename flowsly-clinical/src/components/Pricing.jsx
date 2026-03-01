import { CheckCircle } from '@phosphor-icons/react';

const plans = [
    {
        name: "Do It Yourself",
        price: "$199",
        period: "/mo",
        desc: "Everything you need to organize your business.",
        features: ["Full CRM & Sales Pipelines", "Unified Inbox & Calendars", "Core Automation Templates", "Unlimited Contacts & Users"],
        accent: false
    },
    {
        name: "Done For You",
        price: "$1,199",
        period: "/mo",
        desc: "We act as your fractional systems team. We build and manage everything.",
        features: ["Dedicated Automation Architect", "Custom Funnel & Pipeline Builds", "Bespoke System Integrations", "Includes $100/mo AI & SMS Credits"],
        accent: true
    }
];

export default function Pricing() {
    return (
        <section id="pricing" className="py-32 px-6 md:px-12 lg:px-24 bg-[#040910] border-b border-white/5 relative z-10">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-[#00D4FF]/20 to-transparent"></div>

            <div className="max-w-7xl mx-auto flex flex-col items-center">
                <div className="mb-20 text-center">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-sans font-bold text-[#E8E8ED] tracking-tight">
                        Ready to <span className="font-serif italic text-[#00D4FF] font-normal">grow?</span>
                    </h2>
                    <p className="mt-6 text-lg text-[#E8E8ED]/60 font-sans max-w-xl mx-auto">
                        Pick the level of help you need. No hidden fees, just results.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl mx-auto items-center">
                    {plans.map((plan, i) => (
                        <div
                            key={i}
                            className={`rounded-[2rem] p-8 md:p-12 relative flex flex-col ${plan.accent
                                ? "bg-[#0B1220] border border-[#00D4FF]/30 shadow-[0_0_80px_rgba(0,212,255,0.1)] scale-100 md:scale-105 z-10"
                                : "bg-[#040910] border border-white/10"
                                }`}
                        >
                            {plan.accent && (
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#00D4FF] text-[#040910] text-[10px] font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                                    Most Popular
                                </div>
                            )}

                            <h3 className="text-2xl font-sans font-bold text-white mb-2">{plan.name}</h3>
                            <p className="text-[#E8E8ED]/50 font-sans text-sm h-10">{plan.desc}</p>

                            <div className="my-8 flex items-baseline gap-1">
                                <span className="text-5xl font-sans font-bold text-white tracking-tighter">{plan.price}</span>
                                <span className="text-white/40 font-mono text-sm">{plan.period}</span>
                            </div>

                            <div className="flex-1 flex flex-col gap-4 mb-10">
                                {plan.features.map((feat, j) => (
                                    <div key={j} className="flex items-center gap-3 text-sm font-sans text-[#E8E8ED]/80">
                                        <CheckCircle className={plan.accent ? "text-[#00D4FF]" : "text-white/30"} weight="fill" />
                                        {feat}
                                    </div>
                                ))}
                            </div>

                            <button
                                className={`w-full py-4 rounded-full font-sans font-bold text-sm transition-transform hover:scale-[1.03] active:scale-[0.98] ${plan.accent
                                    ? "bg-[#00D4FF] text-[#040910] shadow-[0_0_20px_rgba(0,212,255,0.3)]"
                                    : "bg-white/5 text-white hover:bg-white/10"
                                    }`}
                            >
                                Select Plan
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

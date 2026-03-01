import { ArrowRight } from '@phosphor-icons/react';

export default function Contact() {
    return (
        <section id="contact" className="py-32 px-6 md:px-12 lg:px-24 bg-[#040910] border-b border-white/5 relative z-10">
            <div className="max-w-3xl mx-auto flex flex-col items-center">
                <div className="mb-16 text-center">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-sans font-bold text-[#E8E8ED] tracking-tight">
                        Ready to <span className="font-serif italic text-[#00D4FF] font-normal">get organized?</span>
                    </h2>
                    <p className="mt-6 text-lg text-[#E8E8ED]/60 font-sans max-w-xl mx-auto">
                        Drop your info below and we'll reach out to help set up your system.
                    </p>
                </div>

                <form className="w-full max-w-3xl bg-[#0B1220] rounded-[2rem] p-8 md:p-12 border border-white/5 shadow-2xl relative overflow-hidden mt-8 group/form">

                    {/* Tech Bracket Accents */}
                    <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-[#00D4FF]/30 rounded-tl-[1.8rem] m-2 transition-colors group-hover/form:border-[#00D4FF]/80"></div>
                    <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-[#00D4FF]/30 rounded-tr-[1.8rem] m-2 transition-colors group-hover/form:border-[#00D4FF]/80"></div>
                    <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-[#00D4FF]/30 rounded-bl-[1.8rem] m-2 transition-colors group-hover/form:border-[#00D4FF]/80"></div>
                    <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-[#00D4FF]/30 rounded-br-[1.8rem] m-2 transition-colors group-hover/form:border-[#00D4FF]/80"></div>

                    {/* Subtle light effect behind form */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-[#00D4FF]/5 rounded-full blur-[80px] -z-10 pointer-events-none"></div>

                    <div className="flex flex-col md:flex-row gap-6 mb-8 relative z-10">
                        <div className="flex-1 border border-white/10 rounded-xl p-4 bg-[#040910]/50 relative group transition-colors focus-within:border-[#00D4FF]/50 focus-within:bg-[#040910]">
                            <label htmlFor="firstName" className="font-mono text-[10px] font-bold text-[#E8E8ED]/40 uppercase tracking-[0.2em] group-focus-within:text-[#00D4FF] transition-colors block mb-2">First Name</label>
                            <input type="text" id="firstName" name="first_name" required className="w-full bg-transparent text-[#E8E8ED] text-base placeholder-white/30 focus:outline-none" placeholder="John" />
                        </div>
                        <div className="flex-1 border border-white/10 rounded-xl p-4 bg-[#040910]/50 relative group transition-colors focus-within:border-[#00D4FF]/50 focus-within:bg-[#040910]">
                            <label htmlFor="lastName" className="font-mono text-[10px] font-bold text-[#E8E8ED]/40 uppercase tracking-[0.2em] group-focus-within:text-[#00D4FF] transition-colors block mb-2">Last Name</label>
                            <input type="text" id="lastName" name="last_name" required className="w-full bg-transparent text-[#E8E8ED] text-base placeholder-white/30 focus:outline-none" placeholder="Doe" />
                        </div>
                    </div>

                    <div className="border border-white/10 rounded-xl p-4 bg-[#040910]/50 mb-8 relative group transition-colors focus-within:border-[#00D4FF]/50 focus-within:bg-[#040910] z-10">
                        <label htmlFor="email" className="font-mono text-[10px] font-bold text-[#E8E8ED]/40 uppercase tracking-[0.2em] group-focus-within:text-[#00D4FF] transition-colors block mb-2">Work Email</label>
                        <input type="email" id="email" name="email" required className="w-full bg-transparent text-[#E8E8ED] text-base placeholder-white/30 focus:outline-none" placeholder="john@company.com" />
                    </div>

                    <div className="border border-white/10 rounded-xl p-4 bg-[#040910]/50 mb-10 relative group transition-colors focus-within:border-[#00D4FF]/50 focus-within:bg-[#040910] z-10">
                        <label htmlFor="message" className="font-mono text-[10px] font-bold text-[#E8E8ED]/40 uppercase tracking-[0.2em] group-focus-within:text-[#00D4FF] transition-colors block mb-2">What are your biggest bottlenecks?</label>
                        <textarea id="message" name="biggest_bottleneck" rows="3" className="w-full bg-transparent text-[#E8E8ED] text-base placeholder-white/30 focus:outline-none resize-none pt-2" placeholder="We lose track of leads..." />
                    </div>

                    <div className="flex justify-end relative z-10">
                        <button type="submit" className="group relative overflow-hidden rounded-xl bg-[#00D4FF] text-[#040910] px-8 py-4 text-sm font-sans font-bold transition-transform hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_20px_rgba(0,212,255,0.2)]">
                            <span className="relative z-10 flex items-center justify-center gap-2">
                                Transmit Request
                                <ArrowRight weight="bold" className="group-hover:translate-x-1 transition-transform" />
                            </span>
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
}

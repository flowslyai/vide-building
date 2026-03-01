import { GithubLogo, TwitterLogo, LinkedinLogo } from '@phosphor-icons/react';

export default function Footer() {
    return (
        <footer className="bg-[#020408] pt-24 pb-8 px-6 md:px-12 lg:px-24 rounded-t-[3rem] mt-[-2rem] relative z-20 border-t border-white/5">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="md:col-span-2">
                        <a href="/" className="inline-block mb-6 group">
                            <img src="/logo.svg" alt="Flowsly" className="h-8 w-auto brightness-0 invert opacity-80 group-hover:opacity-100 transition-opacity" />
                        </a>
                        <p className="text-[#E8E8ED]/40 font-sans text-sm max-w-sm mb-8">
                            The simple CRM that organizes your leads, automates your follow-ups, and helps you close more deals.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-sans font-bold text-white mb-6 uppercase text-xs tracking-wider">Product</h4>
                        <ul className="flex flex-col gap-4 text-sm font-sans text-[#E8E8ED]/60">
                            <li><a href="/#features" className="hover:text-white transition-colors">Features</a></li>
                            <li><a href="/#protocol" className="hover:text-white transition-colors">How it Works</a></li>
                            <li><a href="/#pricing" className="hover:text-white transition-colors">Pricing</a></li>
                            <li><a href="/#contact" className="hover:text-white transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-sans font-bold text-white mb-6 uppercase text-xs tracking-wider">Legal</h4>
                        <ul className="flex flex-col gap-4 text-sm font-sans text-[#E8E8ED]/60">
                            <li><a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a></li>
                            <li><a href="/terms" className="hover:text-white transition-colors">Terms of Service</a></li>
                            <li><a href="/eula" className="hover:text-white transition-colors">EULA</a></li>
                            <li><a href="/disclaimer" className="hover:text-white transition-colors">Disclaimer</a></li>
                        </ul>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10">
                    <div className="text-[#E8E8ED]/30 text-xs font-mono mb-4 md:mb-0">
                        © {new Date().getFullYear()} Flowsly Inc. All systems go.
                    </div>

                    <div className="flex items-center gap-4 text-[#E8E8ED]/50">
                        <a href="#" className="hover:text-white transition-colors"><TwitterLogo size={20} /></a>
                        <a href="#" className="hover:text-white transition-colors"><LinkedinLogo size={20} /></a>
                        <a href="#" className="hover:text-white transition-colors"><GithubLogo size={20} /></a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

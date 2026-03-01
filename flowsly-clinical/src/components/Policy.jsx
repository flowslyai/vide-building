import { useEffect, useRef } from 'react';

export default function Policy({ id, fallbackUrl }) {
    const containerRef = useRef(null);

    useEffect(() => {
        if (!containerRef.current) return;

        // Reset container and initialize the embed div expected by the script
        containerRef.current.innerHTML = `
            <div id="${id}" class="policy_embed_div" width="640" height="480"> 
                Please wait while the policy is loaded. If it does not load, please <a rel="nofollow" href="${fallbackUrl}" target="_blank" class="text-[#00D4FF] hover:underline">click here</a> to view the policy.
            </div>
        `;

        // Create and append the Termageddon script
        const script = document.createElement('script');
        script.src = `https://policies.termageddon.com/api/embed/c/${id}.js`;
        script.async = true;
        containerRef.current.appendChild(script);

        return () => {
            if (containerRef.current) {
                containerRef.current.innerHTML = '';
            }
        };
    }, [id, fallbackUrl]);

    return (
        <section className="py-32 px-6 md:px-12 lg:px-24 bg-[#040910] min-h-screen pt-40 relative z-10">
            <div className="max-w-4xl mx-auto bg-[#0B1220] rounded-[2rem] p-8 md:p-12 border border-white/5 shadow-2xl relative overflow-hidden text-[#E8E8ED]/70 font-sans prose prose-invert max-w-none">
                <div ref={containerRef} className="w-full" />
            </div>
        </section>
    );
}

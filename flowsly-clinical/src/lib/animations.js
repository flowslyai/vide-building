import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const initStaggerFadeUp = (trigger, targets) => {
    return gsap.fromTo(targets,
        { y: 40, opacity: 0 },
        {
            y: 0,
            opacity: 1,
            duration: 1.2,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
                trigger: trigger,
                start: "top 80%",
            }
        }
    );
};

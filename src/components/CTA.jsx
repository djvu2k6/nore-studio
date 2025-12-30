import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const UnifiedFooter = () => {
    useEffect(() => {
        // 1. Infinite Marquee Animation
        gsap.to(".marquee-inner", {
            xPercent: -50,
            repeat: -1,
            duration: 15,
            ease: "linear"
        });

        // 2. Button "Pop-in" Animation
        gsap.from(".cta-button", {
            scale: 0.8,
            opacity: 0,
            duration: 1,
            ease: "back.out(1.7)",
            scrollTrigger: {
                trigger: ".cta-button",
                start: "top 90%",
            }
        });
    }, []);

    return (
        <footer id="contact" className="bg-burnt text-noir pt-32 pb-10 border-t-4 border-noir overflow-hidden">
            {/* The Infinite Marquee - Acting as a Divider */}
            <div className="border-y-4 border-noir py-8 bg-parchment overflow-hidden whitespace-nowrap rotate-[-1deg] scale-105">
                <div className="marquee-inner flex font-black text-6xl md:text-9xl uppercase tracking-tighter italic">
                    <span className="mx-4">Ready to Talk? •</span>
                    <span className="mx-4 outline-text-noir">Ready to Talk? •</span>
                    <span className="mx-4">Ready to Talk? •</span>
                    <span className="mx-4 outline-text-noir">Ready to Talk? •</span>
                    {/* Seamless Loop */}
                    <span className="mx-4">Ready to Talk? •</span>
                    <span className="mx-4 outline-text-noir">Ready to Talk? •</span>
                    <span className="mx-4">Ready to Talk? •</span>
                    <span className="mx-4 outline-text-noir">Ready to Talk? •</span>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="container mx-auto px-6 mt-32 flex flex-col md:flex-row justify-between items-center md:items-end">
                <div className="max-w-3xl text-center md:text-left mb-20 md:mb-0">
                    <h2 className="text-parchment text-6xl md:text-[8vw] font-black uppercase leading-[0.85] tracking-tighter mb-8">
                        Let’s build <br /> <span className="text-noir">the future.</span>
                    </h2>
                    <p className="text-noir/80 text-xl font-bold uppercase tracking-widest max-w-md mx-auto md:mx-0">
                        ACCEPTING 2 HIGH-IMPACT PROJECTS FOR Q1 2026.
                    </p>
                </div>

                {/* Neo-Brutalist Big Button */}
                <button className="cta-button group relative bg-noir text-parchment p-12 md:p-20 rounded-full border-4 border-parchment shadow-[12px_12px_0px_0px_rgba(244,235,208,1)] hover:shadow-none hover:translate-x-3 hover:translate-y-3 transition-all duration-500 overflow-hidden w-64 h-64 md:w-80 md:h-80 flex items-center justify-center">
                    <span className="relative z-10 text-2xl md:text-3xl font-black uppercase tracking-tighter">Get In Touch</span>
                    <div className="absolute inset-0 bg-tarantino scale-0 group-hover:scale-100 transition-transform duration-700 rounded-full origin-center"></div>
                    <span className="absolute inset-0 flex items-center justify-center text-noir opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 text-3xl font-black uppercase italic">
                        Now
                    </span>
                </button>
            </div>

            {/* Final Info & Massive Logo */}
            <div className="container mx-auto px-6 mt-40 pt-12 border-t-2 border-noir/10 flex flex-col md:flex-row justify-between items-center text-noir font-black uppercase text-xs tracking-[0.3em] gap-8">
                <div className="flex space-x-12">
                    <a href="#" className="hover:text-parchment transition">X / TWITTER</a>
                    <a href="#" className="hover:text-parchment transition">LINKEDIN</a>
                    <a href="#" className="hover:text-parchment transition">GITHUB</a>
                </div>
                <div className="text-center md:text-right">
                    THOUGHTFUL TECHNOLOGY. REAL RESULTS.
                </div>
            </div>

            {/* The Massive "Closing Credit" NORE logo */}
            <div className="mt-10 overflow-hidden select-none pointer-events-none opacity-20">
                <h2 className="text-[25vw] font-black leading-[0.7] tracking-tighter uppercase text-noir">
                    NORE<span className="text-parchment">.</span>
                </h2>
            </div>
        </footer>
    );
};

export default UnifiedFooter;
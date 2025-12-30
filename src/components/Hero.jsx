import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Hero = () => {
    const titleRef = useRef(null);

    useEffect(() => {
        const lines = titleRef.current.querySelectorAll('.line-span');
        gsap.fromTo(lines,
            { y: "100%", skewY: 10 },
            {
                y: 0,
                skewY: 0,
                duration: 1.5,
                stagger: 0.1,
                ease: "power4.out"
            }
        );
    }, []);

    return (
        <section className="h-screen flex flex-col justify-center px-6 md:px-12 relative overflow-hidden bg-parchment">
            {/* We use a container with a slightly smaller font size (8.5vw instead of 10vw) 
        to ensure it fits horizontally and vertically.
      */}
            <div ref={titleRef} className="flex flex-col z-10">

                {/* Line 1 */}
                <div className="overflow-hidden py-1 md:py-2">
                    <h1 className="line-span text-[12vw] md:text-[8.5vw] font-black leading-[1] uppercase tracking-tighter">
                        We Build
                    </h1>
                </div>

                {/* Line 2 - Tarantino Yellow */}
                <div className="overflow-hidden py-1 md:py-2 -mt-[2vw]">
                    <h1 className="line-span text-[12vw] md:text-[8.5vw] font-black leading-[1] uppercase tracking-tighter text-tarantino italic">
                        Software That
                    </h1>
                </div>

                {/* Line 3 */}
                <div className="overflow-hidden py-1 md:py-2 -mt-[2vw]">
                    <h1 className="line-span text-[12vw] md:text-[8.5vw] font-black leading-[1] uppercase tracking-tighter">
                        Solves Problems.
                    </h1>
                </div>
            </div>

            {/* Subtext and CTAs - Positioned to be visible above the fold */}
            <div className="mt-6 md:mt-8 max-w-2xl z-10">
                <p className="text-base md:text-lg font-medium leading-relaxed mb-8 opacity-80 text-noir">
                    Custom web apps, SaaS platforms, and AI automation designed around your business challenges.
                    Thoughtful solutions that deliver real results.
                </p>

                <div className="flex flex-wrap gap-4">
                    <button className="bg-noir text-parchment px-6 md:px-8 py-3 md:py-4 uppercase font-bold text-xs md:text-sm tracking-widest hover:bg-burnt transition-all active:scale-95">
                        Start Your Project
                    </button>
                    <button className="border-2 border-noir text-noir px-6 md:px-8 py-3 md:py-4 uppercase font-bold text-xs md:text-sm tracking-widest hover:bg-noir hover:text-parchment transition-all active:scale-95">
                        View Our Work
                    </button>
                </div>
            </div>

            {/* Background Aesthetic Element (Optional) */}
            <div className="absolute top-1/2 right-[-10%] w-[50vw] h-[50vw] bg-tarantino/5 rounded-full blur-[120px] -z-10" />
        </section>
    );
};

export default Hero;
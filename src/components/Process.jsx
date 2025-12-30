import React from 'react';

const steps = [
    {
        num: "01",
        title: "Deep Listening",
        desc: "We don't start with a pitch. We start by dismantling your business challenges to find the root cause of the friction."
    },
    {
        num: "02",
        title: "Surgical Engineering",
        desc: "Our team builds bespoke architecture. No bloat, no generic templates—just high-performance code tailored to you."
    },
    {
        num: "03",
        title: "Iterative Deployment",
        desc: "You're never in the dark. We work in rapid sprints with regular updates, ensuring the product evolves with your feedback."
    }
];

const Process = () => (
    <section className="px-10 py-32 bg-noir text-parchment reveal">
        <div className="mb-24">
            <h2 className="text-xs uppercase tracking-[0.4em] font-black mb-6 text-tarantino">How We Work</h2>
            <p className="text-5xl font-black uppercase tracking-tighter max-w-3xl">
                We build with regular updates and clear communication.
                <span className="text-white/30"> You're involved throughout.</span>
            </p>
        </div>

        <div className="grid md:grid-cols-3 gap-16">
            {steps.map((step, i) => (
                <div key={i} className="relative pt-12 border-t border-white/10 group">
                    <span className="absolute top-4 left-0 text-tarantino font-black tracking-widest text-sm">
                        {step.num}
                    </span>
                    <h3 className="text-2xl font-black uppercase mb-6 group-hover:text-burnt transition-colors">
                        {step.title}
                    </h3>
                    <p className="text-white/60 leading-relaxed font-medium italic">
                        "{step.desc}"
                    </p>
                </div>
            ))}
        </div>
    </section>
);

export default Process;
import React from 'react';

const Footer = () => (
    <footer className="bg-parchment text-noir pt-40 pb-10 px-10 border-t border-noir/10">
        <div className="flex flex-col md:flex-row justify-between items-start mb-32 gap-12">
            <div className="max-w-sm">
                <div className="text-3xl font-black tracking-tighter uppercase italic mb-6">NORE.</div>
                <p className="font-bold text-sm uppercase tracking-wider opacity-60">
                    Thoughtful Technology.<br />
                    Real Results.
                </p>
            </div>

            <div className="grid grid-cols-2 gap-20">
                <div>
                    <h4 className="text-xs font-black uppercase tracking-[0.3em] mb-6 opacity-40">Social</h4>
                    <ul className="flex flex-col gap-2 font-bold uppercase text-sm tracking-tighter">
                        <li><a href="#" className="hover:text-burnt transition">LinkedIn</a></li>
                        <li><a href="#" className="hover:text-burnt transition">X (Twitter)</a></li>
                        <li><a href="#" className="hover:text-burnt transition">GitHub</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-xs font-black uppercase tracking-[0.3em] mb-6 opacity-40">Location</h4>
                    <p className="font-bold uppercase text-sm tracking-tighter">
                        Remote First.<br />
                        Global Reach.
                    </p>
                </div>
            </div>
        </div>

        {/* Massive Bottom Text */}
        <div className="overflow-hidden">
            <h2 className="text-[22vw] font-black leading-[0.7] tracking-tighter uppercase select-none pointer-events-none">
                NORE<span className="text-tarantino">.</span>
            </h2>
        </div>

        <div className="mt-10 pt-10 border-t border-noir/5 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase font-black tracking-[0.2em] opacity-40">
            <p>© 2025 NORE STUDIO — ALL RIGHTS RESERVED.</p>
            <p>BUILT ON THE DIGITAL FRONTIER.</p>
        </div>
    </footer>
);

export default Footer;
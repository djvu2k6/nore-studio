import React from 'react';

const Navbar = () => (
    <nav className="fixed w-full z-50 mix-blend-difference text-parchment px-10 py-8 flex justify-between items-center">
        <div className="text-2xl font-black tracking-tighter uppercase italic">Nore.</div>
        <div className="flex gap-10 text-xs uppercase tracking-[0.2em] font-bold">
            <a href="#work" className="hover:text-tarantino transition">Work</a>
            <a href="#services" className="hover:text-tarantino transition">Services</a>
            <button className="border-b border-parchment hover:border-tarantino transition">Get in Touch</button>
        </div>
    </nav>
);

export default Navbar;
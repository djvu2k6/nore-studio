import React from 'react';

const projectList = [
    { name: "Student Management", tag: "Education", color: "bg-noir text-parchment" },
    { name: "Bus Fleet Management", tag: "Logistics", color: "bg-burnt text-noir" },
    { name: "AI Legal Assistant", tag: "Intelligence", color: "bg-tarantino text-noir" }
];

const Projects = () => (
    <section id="work" className="py-32 reveal">
        <div className="px-10 mb-16">
            <h2 className="text-xs uppercase tracking-[0.4em] font-black mb-4">Recent Projects</h2>
        </div>
        <div className="flex flex-col">
            {projectList.map((p, i) => (
                <div key={i} className={`group py-20 px-10 border-b border-noir flex justify-between items-center transition-all hover:pl-16 cursor-pointer ${p.color}`}>
                    <h3 className="text-5xl md:text-7xl font-black uppercase tracking-tighter">{p.name}</h3>
                    <span className="text-sm font-bold uppercase tracking-widest hidden md:block">{p.tag}</span>
                </div>
            ))}
        </div>
    </section>
);

export default Projects;
import React from 'react';
import { useLenis } from './hooks/useLenis';

// Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CustomCursor from './components/CustomCursor';
import Services from './components/Services';
import Projects from './components/Projects';
import Process from './components/Process';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  useLenis(); // Smooth scroll initialization

  return (
    <div className="bg-parchment text-noir selection:bg-tarantino min-h-screen relative">
      {/* 1. Add the texture and cursor first */}
      <div className="noise-overlay" />
      <CustomCursor />

      <Navbar />

      <main>
        <Hero />

        {/* UNCOMMENT THESE ONE BY ONE TO FIND THE CRASH */}
        <Services />
        <Projects />
        <Process />
        <CTA />
      </main>

      {/*<Footer />*/}
    </div>
  );
}

export default App;
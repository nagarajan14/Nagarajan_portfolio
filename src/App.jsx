import React, { useState, useEffect } from 'react';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import NeuralBackgroundCanvas from './components/NeuralBackgroundCanvas';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';

function App() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate initial loading time for preloader
        const timer = setTimeout(() => {
            setLoading(false);
        }, 2000); // 2 second preloader as requested

        return () => clearTimeout(timer);
    }, []);

    return (
        <>
            {loading ? (
                <Preloader />
            ) : (
                <div className="relative w-full min-h-screen">
                    <NeuralBackgroundCanvas />
                    <Navbar />

                    <main className="relative z-10 w-full">
                        <Hero />
                        <About />
                        <Skills />
                        <Experience />
                        <Projects />
                        <Education />
                        <Contact />
                    </main>
                </div>
            )}
        </>
    );
}

export default App;

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    const [typedName, setTypedName] = useState('');
    const [glitchTrigger, setGlitchTrigger] = useState(false);
    const fullName = "NAGARAJAN R";

    // Typewriter effect for name
    useEffect(() => {
        let i = 0;
        const typingInterval = setInterval(() => {
            if (i < fullName.length) {
                setTypedName(prev => prev + fullName.charAt(i));
                i++;
            } else {
                clearInterval(typingInterval);
                // Trigger glitch immediately after typing finishes
                setGlitchTrigger(true);
                setTimeout(() => setGlitchTrigger(false), 300);
            }
        }, 150); // Speed of typing

        return () => clearInterval(typingInterval);
    }, []);

    // Tagline loop glitch
    const [taglineGlitch, setTaglineGlitch] = useState(false);
    useEffect(() => {
        const taglineInterval = setInterval(() => {
            setTaglineGlitch(true);
            setTimeout(() => setTaglineGlitch(false), 200);
        }, 5000);
        return () => clearInterval(taglineInterval);
    }, []);

    const subtitleWords = "Mechanical Engineer | AI/ML Enthusiast | Data Scientist in Making".split(" ");
    const floatingKeywords = ["Python", "ML", "Data", "AI", "NLP", "GenAI", "Neural", "Pandas"];

    return (
        <section id="hero" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
            {/* Scanline effect sweeps down once on load */}
            <motion.div
                className="scanline"
                initial={{ top: "-100%" }}
                animate={{ top: "100%" }}
                transition={{ duration: 3, ease: "linear" }}
            />

            {/* Floating Background Tech Keywords */}
            <div className="absolute inset-0 pointer-events-none z-0">
                {floatingKeywords.map((word, index) => (
                    <motion.div
                        key={index}
                        className="absolute text-gold opacity-[0.06] font-orbitron font-bold whitespace-nowrap"
                        style={{
                            fontSize: `${Math.random() * 4 + 2}rem`,
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                        }}
                        animate={{
                            y: [0, Math.random() * -100 - 50],
                            x: [0, (Math.random() - 0.5) * 50]
                        }}
                        transition={{
                            duration: Math.random() * 20 + 20,
                            repeat: Infinity,
                            ease: "linear"
                        }}
                    >
                        {word}
                    </motion.div>
                ))}
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 w-full flex flex-col lg:grid lg:grid-cols-2 gap-8 lg:gap-12 items-center z-10 relative mt-16 lg:mt-0">

                {/* Left Side: Typography & CTAs */}
                <div className="flex flex-col justify-center space-y-4 md:space-y-6 text-center lg:text-left">
                    <div className="relative inline-block mx-auto lg:mx-0">
                        <h1 className={`text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-orbitron font-bold text-white tracking-widest ${glitchTrigger ? 'animate-glitch' : ''}`}>
                            {typedName}
                            <span className="animate-pulse text-gold">_</span>

                            {/* Manual Glitch Layers for specific timing */}
                            {glitchTrigger && (
                                <>
                                    <span className="absolute top-0 left-0 -ml-[4px] text-glitch-red mix-blend-screen">{fullName}</span>
                                    <span className="absolute top-0 left-0 ml-[4px] text-glitch-cyan mix-blend-screen">{fullName}</span>
                                </>
                            )}
                        </h1>
                    </div>

                    <div className="text-base sm:text-lg md:text-xl lg:text-2xl font-inter text-gray-300 flex flex-wrap justify-center lg:justify-start gap-x-2">
                        {subtitleWords.map((word, index) => (
                            <motion.span
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 2.5 + (index * 0.1) }} // Wait for typing to finish approximately
                                className={word === "|" ? "text-gold mx-1 sm:mx-2 hidden sm:inline-block" : ""}
                            >
                                {word === "|" ? "|" : word}
                            </motion.span>
                        ))}
                    </div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 4 }}
                        className={`text-lg sm:text-xl md:text-2xl font-syne text-gold-muted italic relative w-full lg:w-max mx-auto lg:mx-0 ${taglineGlitch ? 'animate-glitch' : ''}`}
                    >
                        "Engineering the Future with Intelligence"
                        {taglineGlitch && (
                            <>
                                <span className="absolute top-0 left-0 -ml-[2px] text-glitch-red mix-blend-screen">"Engineering the Future with Intelligence"</span>
                                <span className="absolute top-0 left-0 ml-[2px] text-glitch-cyan mix-blend-screen">"Engineering the Future with Intelligence"</span>
                            </>
                        )}
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 4.5 }}
                        className="flex flex-col sm:flex-row gap-4 sm:gap-6 pt-6 sm:pt-8 justify-center lg:justify-start"
                    >
                        <a href="#projects" className="group relative px-6 sm:px-8 py-3 sm:py-4 bg-gold text-black font-orbitron font-bold uppercase tracking-wider rounded-full overflow-hidden text-center text-sm sm:text-base shadow-[0_0_20px_rgba(255,215,0,0.4)] hover:shadow-[0_0_35px_rgba(255,215,0,0.7)] transition-all duration-300 transform hover:-translate-y-1">
                            <span className="relative z-10 flex items-center justify-center gap-2">View My Work <span className="group-hover:translate-x-1 transition-transform">→</span></span>
                            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none z-0"></div>
                        </a>

                        <a href="/resume.pdf" target="_blank" className="group relative px-6 sm:px-8 py-3 sm:py-4 bg-black/40 backdrop-blur-md border border-gold/30 text-gray-200 font-orbitron uppercase tracking-wider rounded-full hover:border-gold hover:text-gold transition-all duration-300 text-center text-sm sm:text-base shadow-lg hover:shadow-[0_0_20px_rgba(212,175,55,0.2)] transform hover:-translate-y-1">
                            <span className="relative z-10 flex items-center justify-center gap-2">
                                Download Resume
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 group-hover:translate-y-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                </svg>
                            </span>
                        </a>
                    </motion.div>
                </div>

                {/* Right Side: Abstract 3D Golden Sphere animation */}
                <div className="hidden lg:flex justify-center items-center relative h-[500px]">
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="relative w-80 h-80 rounded-full border-[1px] border-gold/30 flex items-center justify-center transform-style-3d"
                    >
                        <motion.div
                            animate={{ rotateX: 360, rotateY: 180 }}
                            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                            className="absolute w-full h-full rounded-full border-[2px] border-gold/40 shadow-[0_0_30px_rgba(212,175,55,0.2)]"
                        />
                        <motion.div
                            animate={{ rotateY: 360, rotateZ: 180 }}
                            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                            className="absolute w-full h-full rounded-full border-[1px] border-gold-bright/60 shadow-[0_0_15px_rgba(255,215,0,0.3)] scale-90"
                        />
                        <motion.div
                            animate={{ rotateX: 180, rotateZ: 360 }}
                            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                            className="absolute w-full h-full rounded-full border-[3px] border-gold/20 scale-110"
                        />
                        {/* Center pulsing core */}
                        <motion.div
                            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                            className="w-16 h-16 rounded-full bg-gold-bright blur-xl mix-blend-screen"
                        />
                    </motion.div>
                </div>

            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 5, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
            >
                <span className="text-gold-muted text-xs font-orbitron tracking-widest mb-4 uppercase">Scroll</span>
                <div className="w-[1px] h-16 bg-white/20 relative overflow-hidden">
                    <motion.div
                        className="w-full h-1/2 bg-gold absolute top-0"
                        animate={{
                            top: ["0%", "100%"],
                            opacity: [0, 1, 0]
                        }}
                        transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    />
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;

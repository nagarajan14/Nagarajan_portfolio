import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Preloader = () => {
    const [glitching, setGlitching] = useState(false);

    useEffect(() => {
        // Random glitch effect interval
        const glitchInterval = setInterval(() => {
            setGlitching(true);
            setTimeout(() => setGlitching(false), 200);
        }, 800);

        return () => clearInterval(glitchInterval);
    }, []);

    return (
        <AnimatePresence>
            <motion.div
                className="fixed inset-0 z-50 flex items-center justify-center bg-primary"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
            >
                <div className="relative">
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        className={`text-6xl md:text-8xl font-orbitron font-bold text-gold tracking-widest relative ${glitching ? 'animate-glitch' : ''
                            }`}
                    >
                        NR

                        {/* Glitch layers */}
                        {glitching && (
                            <>
                                <span className="absolute top-0 left-0 -ml-[2px] text-glitch-red opacity-70 mix-blend-screen">NR</span>
                                <span className="absolute top-0 left-0 ml-[2px] text-glitch-cyan opacity-70 mix-blend-screen">NR</span>
                            </>
                        )}

                        {/* Outline fill animation effect */}
                        <motion.div
                            className="absolute inset-0 text-gold-bright overflow-hidden whitespace-nowrap"
                            initial={{ width: "0%" }}
                            animate={{ width: "100%" }}
                            transition={{ duration: 1.2, ease: "easeInOut", delay: 0.3 }}
                        >
                            NR
                        </motion.div>
                    </motion.div>

                    <motion.div
                        className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-32 h-[1px] bg-gold/30"
                        initial={{ width: 0, opacity: 0 }}
                        animate={{ width: 128, opacity: 1 }}
                        transition={{ delay: 0.5, duration: 0.5 }}
                    >
                        <motion.div
                            className="h-full bg-gold shadow-[0_0_8px_#D4AF37]"
                            initial={{ width: "0%" }}
                            animate={{ width: "100%" }}
                            transition={{ duration: 1.2, ease: "easeInOut", delay: 0.3 }}
                        />
                    </motion.div>
                </div>
            </motion.div>
        </AnimatePresence>
    );
};

export default Preloader;

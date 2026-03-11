import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const About = () => {
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"]
    });

    const traits = [
        "Leadership",
        "Problem-Solving",
        "Communication",
        "Teamwork",
        "Public Speaking"
    ];

    return (
        <section id="about" ref={sectionRef} className="relative py-24 min-h-screen flex items-center bg-primary z-10 overflow-hidden">

            {/* Slow rotating golden grid mesh background */}
            <motion.div
                className="absolute inset-0 z-0 pointer-events-none opacity-5"
                style={{
                    backgroundImage: `linear-gradient(to right, #D4AF37 1px, transparent 1px), linear-gradient(to bottom, #D4AF37 1px, transparent 1px)`,
                    backgroundSize: '50px 50px',
                }}
                animate={{
                    rotateX: [60, 60],
                    rotateZ: [0, 360],
                    scale: 2
                }}
                transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
            />

            <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center z-10">

                {/* Left Side: Animated Avatar */}
                <div className="flex justify-center items-center h-[400px]">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true, margin: "-100px" }}
                        className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center group"
                    >
                        {/* Outer Rotating Ring */}
                        <motion.div
                            className="absolute inset-0 border-[1px] border-gold/30 rounded-full"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        />
                        <motion.div
                            className="absolute inset-4 border-[1px] border-gold/20 rounded-full border-dashed"
                            animate={{ rotate: -360 }}
                            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                        />

                        {/* Photo Container */}
                        <div className="w-52 h-52 sm:w-64 sm:h-64 rounded-full border-2 border-gold shadow-[0_0_30px_rgba(212,175,55,0.4)] relative overflow-hidden group-hover:shadow-[0_0_50px_rgba(212,175,55,0.6)] transition-all duration-500 z-10">
                            <img
                                src="/profile.jpg"
                                alt="Nagarajan R"
                                className="w-full h-full object-cover object-center transform group-hover:scale-110 transition-transform duration-700 ease-out"
                            />
                            {/* Inner gradient overlay for aesthetic blending */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent mix-blend-overlay"></div>
                        </div>

                        {/* Floating elements around the avatar */}
                        <motion.div
                            className="absolute -bottom-2 -right-2 sm:-bottom-4 sm:-right-4 w-12 h-12 sm:w-16 sm:h-16 bg-gold/10 backdrop-blur-md border border-gold/30 rounded-full z-20 flex items-center justify-center shadow-lg"
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        >
                            <span className="text-gold font-orbitron text-xs sm:text-sm font-bold">AI</span>
                        </motion.div>
                        <motion.div
                            className="absolute -top-2 -left-2 sm:-top-4 sm:-left-4 w-10 h-10 sm:w-14 sm:h-14 bg-white/5 backdrop-blur-md border border-white/10 rounded-full z-0 flex items-center justify-center shadow-lg"
                            animate={{ y: [0, 15, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                        >
                            <span className="text-gray-300 font-orbitron text-[10px] sm:text-xs tracking-wider">ML</span>
                        </motion.div>

                    </motion.div>
                </div>

                {/* Right Side: Text & Tags */}
                <div className="flex flex-col space-y-8">
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true, margin: "-50px" }}
                    >
                        <h2 className="text-4xl md:text-5xl font-orbitron font-bold text-white mb-2 tracking-wide">
                            ABOUT <span className="text-gold">ME</span>
                        </h2>
                        <div className="w-20 h-1 bg-gold rounded-full"></div>
                    </motion.div>

                    <motion.div
                        className="space-y-4 sm:space-y-6 text-gray-300 font-inter text-base sm:text-lg leading-relaxed relative"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true, margin: "-50px" }}
                    >
                        {/* Left border accent */}
                        <div className="absolute left-[-16px] sm:left-[-20px] top-2 bottom-2 w-[2px] bg-gold/30"></div>

                        <p>
                            A Mechanical Engineering student at <span className="text-white font-semibold">ACGCET (2022–2026)</span> with a CGPA of 7.54, passionate about Data Science and AI/ML.
                        </p>
                        <p>
                            I blend <span className="text-gold font-medium">engineering precision</span> with <span className="text-gold font-medium">intelligent systems thinking</span>. Currently interning in Machine Learning at GradTwin and previously completed a Generative AI internship with HCLTech × GUVI.
                        </p>
                    </motion.div>

                    {/* Core Traits as bouncing pills */}
                    <div className="pt-2 sm:pt-4">
                        <h3 className="text-xs sm:text-sm font-orbitron text-gold-muted tracking-widest uppercase mb-3 sm:mb-4">Core Traits</h3>
                        <div className="flex flex-wrap gap-2 sm:gap-3">
                            {traits.map((trait, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, scale: 0, y: 20 }}
                                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                                    transition={{
                                        type: "spring",
                                        stiffness: 200,
                                        damping: 10,
                                        delay: 0.4 + (index * 0.1)
                                    }}
                                    viewport={{ once: true, margin: "-50px" }}
                                    whileHover={{
                                        y: -5,
                                        boxShadow: "0 10px 15px -3px rgba(212, 175, 55, 0.3)",
                                        borderColor: "#FFD700"
                                    }}
                                    className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-gold/40 bg-gold/5 text-gray-200 font-inter text-xs sm:text-sm cursor-none clickable relative overflow-hidden group"
                                >
                                    <span className="relative z-10">{trait}</span>
                                    <div className="absolute inset-0 bg-gold transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 z-0 opacity-20"></div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default About;

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ExperienceCard = ({ exp, index, isLeft }) => {
    return (
        <div className={`flex w-full ${isLeft ? 'justify-start md:justify-end md:pr-12' : 'justify-start md:pl-12'} relative items-center mb-12 sm:mb-16 md:mb-24 last:mb-0`}>

            {/* Timeline Dot Central (hidden on mobile, absolute center on desktop) */}
            <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-2 border-gold z-20 items-center justify-center">
                <motion.div
                    className="w-2 h-2 rounded-full bg-gold-bright"
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
            </div>

            <motion.div
                initial={{ opacity: 0, x: isLeft ? -50 : 50, rotate: isLeft ? -5 : 5 }}
                whileInView={{ opacity: 1, x: 0, rotate: 0 }}
                transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
                viewport={{ once: true, margin: "-100px" }}
                className={`w-[calc(100%-2.5rem)] md:w-5/12 ml-10 md:ml-0 relative group ${isLeft ? 'md:text-right' : 'text-left'}`}
            >
                {/* Mobile timeline dot */}
                <div className="md:hidden absolute -left-12 top-6 w-4 h-4 rounded-full bg-primary border-2 border-gold z-20 flex items-center justify-center">
                    <motion.div
                        className="w-2 h-2 rounded-full bg-gold-bright"
                        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    />
                </div>

                {/* Mobile line connector to dot */}
                <div className="md:hidden absolute -left-8 top-[1.875rem] w-8 h-[2px] bg-gold/50 z-10" />

                <div className={`p-5 sm:p-6 bg-black/40 backdrop-blur-md border border-gold/20 hover:border-gold/60 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_10px_30px_-10px_rgba(212,175,55,0.3)] relative overflow-hidden
          ${isLeft ? 'border-r-gold hover:border-r-gold/80' : 'border-l-gold hover:border-l-gold/80'} border-l-gold border-r-transparent md:border-l-transparent
        `}>

                    {/* subtle gold scanline inside card */}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gold/5 to-transparent h-[200%] -translate-y-[100%] group-hover:translate-y-[10%] transition-transform duration-1000 ease-in-out pointer-events-none z-0"></div>

                    <div className="relative z-10">
                        <div className={`flex items-center gap-3 mb-2 ${isLeft ? 'md:justify-end' : 'justify-start'}`}>
                            <h3 className="text-lg sm:text-xl md:text-2xl font-orbitron font-bold text-white group-hover:text-gold transition-colors duration-300">
                                {exp.role}
                            </h3>
                            {exp.isLive && (
                                <span className="flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] md:text-xs font-bold bg-white/5 border border-red-500/30 text-gold shadow-[0_0_10px_rgba(255,0,60,0.2)]">
                                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
                                    LIVE
                                </span>
                            )}
                        </div>

                        <div className={`text-gold-muted font-inter font-medium mb-3 sm:mb-4 flex flex-col md:flex-row gap-1 md:gap-3 ${isLeft ? 'md:justify-end' : 'justify-start'} text-sm sm:text-base`}>
                            <span>{exp.company}</span>
                            <span className="hidden md:inline text-gray-600">•</span>
                            <span className="text-gray-400 text-xs sm:text-sm md:text-base">{exp.date}</span>
                        </div>

                        <p className="text-gray-300 font-inter text-xs sm:text-sm leading-relaxed">
                            {exp.description}
                        </p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

const Experience = () => {
    const containerRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start center", "end center"]
    });

    const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

    const experiences = [
        {
            role: "ML Intern",
            company: "GradTwin",
            date: "Ongoing",
            description: "Machine Learning algorithms, model building, predictive analytics, end-to-end ML workflow.",
            isLive: true
        },
        {
            role: "Gen AI Internship",
            company: "HCLTech × GUVI",
            date: "Feb 2026",
            description: "Generative AI, NLP, Pandas, NumPy, tokenization, stemming, data preprocessing.",
            isLive: false
        },
        {
            role: "Intern",
            company: "JRS Renew Power Pvt Ltd, Theni",
            date: "July 2024",
            description: "Renewable energy systems, energy data analysis, industrial workflows.",
            isLive: false
        },
        {
            role: "Intern",
            company: "Modern Eng. Products Pvt Ltd, Cbe",
            date: "June 2025",
            description: "Engineering operations, manufacturing workflows.",
            isLive: false
        }
    ];

    return (
        <section id="experience" className="relative py-24 min-h-screen bg-primary z-10">
            <div className="max-w-7xl mx-auto px-6 md:px-12 w-full z-10 relative">
                <motion.div
                    className="text-center mb-24 flex flex-col items-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true, margin: "-50px" }}
                >
                    <h2 className="text-4xl md:text-5xl font-orbitron font-bold text-white mb-2 tracking-wide">
                        EXPER<span className="text-gold">IENCE</span>
                    </h2>
                    <div className="w-24 h-1 bg-gold rounded-full"></div>
                </motion.div>

                <div className="relative max-w-4xl mx-auto" ref={containerRef}>
                    {/* Background Track Line */}
                    <div className="absolute left-[3px] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-white/10 rounded-full"></div>

                    {/* Animated Scroll Line */}
                    <div className="absolute left-[3px] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] flex justify-center">
                        <motion.div
                            className="w-full bg-gold shadow-[0_0_8px_#D4AF37] origin-top"
                            style={{ scaleY: pathLength }}
                        />
                    </div>

                    <div className="pt-10 pb-10">
                        {experiences.map((exp, index) => (
                            <ExperienceCard
                                key={index}
                                exp={exp}
                                index={index}
                                isLeft={index % 2 === 0}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;

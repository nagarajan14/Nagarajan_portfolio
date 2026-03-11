import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { GraduationCap, BookOpen, Award } from 'lucide-react';

// Counter Hook for animating numbers
const useCountUp = (end, duration = 2, startCounting = false) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!startCounting) return;

        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);

            setCount(progress * end);

            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };

        window.requestAnimationFrame(step);
    }, [end, duration, startCounting]);

    return count;
};

const EducationCard = ({ edu, index }) => {
    const cardRef = useRef(null);
    const isInView = useInView(cardRef, { once: true, margin: "-50px" });

    // Extract number for counting animation if it's a percentage or CGPA
    const scoreValue = parseFloat(edu.score.match(/[\d.]+/)[0]);
    const isPercentage = edu.score.includes('%');

    const currentCount = useCountUp(scoreValue, 2, isInView);

    return (
        <motion.div
            ref={cardRef}
            initial={{ opacity: 0, rotateY: 90 }}
            whileInView={{ opacity: 1, rotateY: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2, type: "spring", damping: 12 }}
            viewport={{ once: true, margin: "-50px" }}
            style={{ perspective: 1000 }}
            className="w-full"
        >
            <div className="h-full bg-black/40 backdrop-blur-md border border-gold/20 p-6 sm:p-8 relative overflow-hidden group hover:border-gold/50 transition-colors duration-500 hover:shadow-[0_0_20px_rgba(212,175,55,0.2)]">

                {/* Animated Gold Top Border Shimmer */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-white/5 overflow-hidden">
                    <motion.div
                        className="w-1/2 h-full bg-gold"
                        initial={{ x: "-100%" }}
                        whileInView={{ x: "200%" }}
                        transition={{ duration: 1.5, delay: index * 0.3 + 0.5, ease: "easeInOut" }}
                        viewport={{ once: true }}
                    />
                </div>

                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded bg-gold/10 flex items-center justify-center text-gold mb-4 sm:mb-6 border border-gold/30 group-hover:bg-gold/20 transition-colors">
                    <edu.icon size={20} className="sm:w-6 sm:h-6" />
                </div>

                <h3 className="text-lg sm:text-xl md:text-2xl font-orbitron font-bold text-white mb-2 leading-tight group-hover:text-gold transition-colors duration-300">
                    {edu.degree}
                </h3>

                <div className="text-gold-muted font-inter text-xs sm:text-sm mb-3 sm:mb-4 tracking-wider">
                    {edu.institution}
                </div>

                <div className="text-gray-400 font-inter text-xs sm:text-sm mb-6 sm:mb-8">
                    {edu.year}
                </div>

                <div className="mt-auto pt-4 sm:pt-6 border-t border-white/10">
                    <div className="flex items-end gap-2">
                        <span className="text-gray-400 text-xs sm:text-sm font-inter">Score:</span>
                        <span className="text-xl sm:text-2xl font-orbitron font-bold text-gold-bright">
                            {isInView ? currentCount.toFixed(isPercentage ? 1 : 2) : "0.00"}
                            {isPercentage ? "%" : "/10"}
                        </span>
                    </div>
                </div>

            </div>
        </motion.div>
    );
};

const Education = () => {
    const educationData = [
        {
            degree: "BE Mechanical Engineering",
            institution: "ACGCET",
            year: "2022–2026",
            score: "7.54/10",
            icon: GraduationCap
        },
        {
            degree: "HSC (12th Grade)",
            institution: "Govt. Hr. Sec. School, Serndamangalam",
            year: "2021",
            score: "80%",
            icon: BookOpen
        },
        {
            degree: "SSLC (10th Grade)",
            institution: "Govt. Hr. Sec. School, Serndamangalam",
            year: "2019",
            score: "73.5%",
            icon: Award
        }
    ];

    return (
        <section id="education" className="relative py-16 md:py-24 min-h-screen bg-primary z-10 flex items-center overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 w-full z-10 relative">
                <motion.div
                    className="text-center mb-12 sm:mb-20 flex flex-col items-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true, margin: "-50px" }}
                >
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-orbitron font-bold text-white mb-2 tracking-wide">
                        EDUCA<span className="text-gold">TION</span>
                    </h2>
                    <div className="w-16 sm:w-24 h-1 bg-gold rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 perspective-1000 mt-8 sm:mt-12">
                    {educationData.map((edu, index) => (
                        <EducationCard key={index} edu={edu} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;

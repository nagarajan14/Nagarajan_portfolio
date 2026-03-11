import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Code, Database, PenTool } from 'lucide-react';

const SkillCard = ({ title, icon: Icon, skills, delay, floatDuration }) => {
    const [isHovered, setIsHovered] = useState(false);
    const cardRef = useRef(null);

    // 3D Tilt Effect State
    const x = useSpring(0, { stiffness: 300, damping: 30 });
    const y = useSpring(0, { stiffness: 300, damping: 30 });
    const rotateX = useTransform(y, [-100, 100], [15, -15]);
    const rotateY = useTransform(x, [-100, 100], [-15, 15]);

    const handleMouseMove = (e) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        x.set(e.clientX - centerX);
        y.set(e.clientY - centerY);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
        setIsHovered(false);
    };

    return (
        <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d"
            }}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay }}
            viewport={{ once: true, margin: "-100px" }}
            className="relative w-full perspective-1000"
        >
            {/* Container that handles the floating animation independently of hover tilt */}
            <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{
                    duration: floatDuration,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: delay
                }}
                className="h-full"
            >
                <div
                    className={`h-full bg-black/40 backdrop-blur-xl border border-gold/20 p-6 sm:p-8 flex flex-col items-center text-center transition-all duration-300 relative overflow-hidden group
          ${isHovered ? 'shadow-[0_0_30px_rgba(212,175,55,0.4)] border-gold/80' : 'shadow-lg'}`}
                    style={{ transform: "translateZ(50px)" }}
                >
                    {/* Glitch Effect on Hover via pseudo elements styling */}
                    <div className={`absolute inset-0 pointer-events-none mix-blend-screen opacity-0 transition-opacity duration-150 ${isHovered ? 'animate-glitch opacity-50' : ''}`}>
                        <div className="absolute inset-0 bg-black/60 translate-x-[2px] border border-glitch-cyan"></div>
                        <div className="absolute inset-0 bg-black/60 -translate-x-[2px] border border-glitch-red"></div>
                    </div>

                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gold/10 rounded-full flex items-center justify-center mb-4 sm:mb-6 border border-gold/40 text-gold-bright transition-transform duration-500 group-hover:scale-110 group-hover:bg-gold/20 relative z-10">
                        <Icon size={24} className="sm:w-8 sm:h-8" />
                    </div>

                    <h3 className="text-lg sm:text-xl font-orbitron font-bold text-white mb-4 sm:mb-6 tracking-wider relative z-10 group-hover:text-gold transition-colors duration-300">
                        {title}
                    </h3>

                    <div className="flex flex-wrap justify-center gap-2 sm:gap-3 w-full relative z-10">
                        {skills.map((skill, idx) => (
                            <div
                                key={idx}
                                className="px-2 sm:px-3 py-1 sm:py-1.5 bg-white/5 border border-white/10 text-gray-300 text-xs sm:text-sm font-inter rounded-md relative overflow-hidden group/tag"
                            >
                                <span className="relative z-10 transition-colors duration-300 group-hover/tag:text-black">
                                    {skill}
                                </span>
                                {/* Shimmer sweep on hover */}
                                <div className="absolute inset-0 bg-gold -translate-x-full group-hover/tag:animate-shimmer opacity-80 z-0"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};

const Skills = () => {
    const sectionRef = useRef(null);

    const skillCategories = [
        {
            title: "Languages & Code",
            icon: Code,
            skills: ["Python", "MySQL", "C", "HTML", "CSS", "JavaScript"],
            floatDuration: 6
        },
        {
            title: "AI/ML & Data Tools",
            icon: Database,
            skills: ["Pandas", "NumPy", "Generative AI", "NLP", "Machine Learning", "Tokenization", "Feature Engineering"],
            floatDuration: 5
        },
        {
            title: "Software & Design",
            icon: PenTool,
            skills: ["PRO E", "ABAQUS", "Figma", "Canva", "Cursor AI", "Antigravity"],
            floatDuration: 7
        }
    ];

    return (
        <section id="skills" ref={sectionRef} className="relative py-16 md:py-24 min-h-screen flex items-center bg-primary z-10 overflow-hidden">

            {/* Slow pulse rings background */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] h-[90vw] md:w-[80vw] md:h-[80vw] max-w-[800px] max-h-[800px] pointer-events-none opacity-10 sm:opacity-20">
                <motion.div
                    className="absolute inset-0 rounded-full border-[1px] border-gold"
                    animate={{ scale: [1, 2, 2], opacity: [0.8, 0, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeOut", delay: 0 }}
                />
                <motion.div
                    className="absolute inset-0 rounded-full border-[1px] border-gold"
                    animate={{ scale: [1, 2, 2], opacity: [0.8, 0, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeOut", delay: 1.3 }}
                />
                <motion.div
                    className="absolute inset-0 rounded-full border-[1px] border-gold"
                    animate={{ scale: [1, 2, 2], opacity: [0.8, 0, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeOut", delay: 2.6 }}
                />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 w-full z-10 relative">
                <motion.div
                    className="text-center mb-12 sm:mb-20 flex flex-col items-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true, margin: "-50px" }}
                >
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-orbitron font-bold text-white mb-2 tracking-wide">
                        TECHNICAL <span className="text-gold">SKILLS</span>
                    </h2>
                    <div className="w-16 sm:w-24 h-1 bg-gold rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-12 lg:gap-8 max-w-6xl mx-auto">
                    {skillCategories.map((category, index) => (
                        <SkillCard
                            key={index}
                            title={category.title}
                            icon={category.icon}
                            skills={category.skills}
                            delay={0.2 + (index * 0.2)}
                            floatDuration={category.floatDuration}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;

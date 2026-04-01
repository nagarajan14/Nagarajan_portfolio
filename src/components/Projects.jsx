import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const ProjectCard = ({ project, index }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [glitchTrigger, setGlitchTrigger] = useState(false);
    const cardRef = useRef(null);

    // Trigger brief glitch exactly on mouse enter
    const handleMouseEnter = () => {
        setIsHovered(true);
        setGlitchTrigger(true);
        setTimeout(() => setGlitchTrigger(false), 150);
    };

    return (
        <motion.div
            ref={cardRef}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            viewport={{ once: true, margin: "-100px" }}
            className="relative w-full h-[350px] sm:h-[400px] md:h-[500px] rounded-sm overflow-hidden group cursor-none clickable"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Giant faded background number */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[150px] sm:text-[200px] md:text-[250px] font-orbitron font-bold text-gold/5 pointer-events-none z-0 select-none">
                0{index + 1}
            </div>

            {/* Full Card Glitch Effect Layers */}
            {glitchTrigger && (
                <div className="absolute inset-0 z-50 pointer-events-none">
                    <div className="absolute inset-0 bg-glitch-cyan opacity-20 translate-x-[5px] mix-blend-screen"></div>
                    <div className="absolute inset-0 bg-glitch-red opacity-20 -translate-x-[5px] mix-blend-screen"></div>
                </div>
            )}

            {/* Card Border & Background */}
            <div className="absolute inset-0 bg-primary/80 border border-gold/20 group-hover:border-gold/50 transition-colors duration-500 z-10">

                {/* Animated Corner Brackets */}
                <div className="absolute top-4 left-4 w-4 h-4 sm:w-6 sm:h-6 border-t-2 border-l-2 border-gold opacity-0 group-hover:opacity-100 group-hover:-translate-x-1 sm:group-hover:-translate-x-2 group-hover:-translate-y-1 sm:group-hover:-translate-y-2 transition-all duration-300"></div>
                <div className="absolute top-4 right-4 w-4 h-4 sm:w-6 sm:h-6 border-t-2 border-r-2 border-gold opacity-0 group-hover:opacity-100 group-hover:translate-x-1 sm:group-hover:translate-x-2 group-hover:-translate-y-1 sm:group-hover:-translate-y-2 transition-all duration-300"></div>
                <div className="absolute bottom-4 left-4 w-4 h-4 sm:w-6 sm:h-6 border-b-2 border-l-2 border-gold opacity-0 group-hover:opacity-100 group-hover:-translate-x-1 sm:group-hover:-translate-x-2 group-hover:translate-y-1 sm:group-hover:translate-y-2 transition-all duration-300"></div>
                <div className="absolute bottom-4 right-4 w-4 h-4 sm:w-6 sm:h-6 border-b-2 border-r-2 border-gold opacity-0 group-hover:opacity-100 group-hover:translate-x-1 sm:group-hover:translate-x-2 group-hover:translate-y-1 sm:group-hover:translate-y-2 transition-all duration-300"></div>

                {/* Parallax abstract background generated via CSS patterns to substitute image */}
                <div className="absolute inset-0 opacity-20 z-0">
                    <div
                        className="w-[150%] h-[150%] absolute top-[-25%] left-[-25%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gold-muted/40 via-primary to-primary transition-transform duration-1000 group-hover:scale-110"
                        style={{
                            backgroundImage: `radial-gradient(rgba(212, 175, 55, 0.2) 2px, transparent 2px)`,
                            backgroundSize: '30px 30px'
                        }}
                    />
                </div>

                {/* Content Container */}
                <div className="absolute inset-0 p-6 sm:p-8 md:p-12 flex flex-col justify-end z-20">

                    {/* Always visible title layer */}
                    <div className={`transition-transform duration-500 ${isHovered ? 'translate-y-0 sm:-translate-y-4' : 'translate-y-8 md:translate-y-16'}`}>
                        <h3 className={`text-2xl sm:text-3xl md:text-4xl font-orbitron font-bold text-white mb-2 sm:mb-4 relative ${isHovered && glitchTrigger ? 'animate-glitch' : ''}`}>
                            {project.title}
                            {isHovered && glitchTrigger && (
                                <>
                                    <span className="absolute top-0 left-0 -ml-[2px] text-glitch-red mix-blend-screen">{project.title}</span>
                                    <span className="absolute top-0 left-0 ml-[2px] text-glitch-cyan mix-blend-screen">{project.title}</span>
                                </>
                            )}
                        </h3>
                    </div>

                    {/* Slide-up details overlay */}
                    <div
                        className={`overflow-hidden transition-all duration-500 origin-bottom 
              ${isHovered ? 'max-h-[300px] opacity-100' : 'max-h-0 opacity-0'}`}
                    >
                        <p className="text-gray-300 font-inter text-sm sm:text-base md:text-lg mb-4 sm:mb-6 leading-relaxed line-clamp-3 sm:line-clamp-none">
                            {project.description}
                        </p>

                        <div className="flex flex-wrap gap-2 mb-6 sm:mb-8">
                            {project.tech.map((tech, idx) => (
                                <span key={idx} className="px-2 sm:px-3 py-1 bg-gold/10 border border-gold/30 text-gold-muted text-xs sm:text-sm font-inter">
                                    {tech}
                                </span>
                            ))}
                        </div>

                        {/* Links */}
                        <div className="flex gap-4">
                            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 sm:gap-2 text-white hover:text-gold transition-colors text-xs sm:text-sm font-orbitron tracking-wider">
                                <ExternalLink size={16} /> LIVE DEMO
                            </a>
                            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 sm:gap-2 text-white hover:text-gold transition-colors text-xs sm:text-sm font-orbitron tracking-wider">
                                <Github size={16} /> SOURCE
                            </a>
                        </div>
                    </div>

                </div>
            </div>
        </motion.div>
    );
};

const Projects = () => {
    const projectsData = [
        {
            title: "Personal Portfolio Website",
            description: "Responsive ultra-premium portfolio built with Cursor AI, interactive UI, complex Framer Motion animations, and hosted online.",
            tech: ["Cursor AI", "React", "Tailwind CSS", "Framer Motion"],
            liveUrl: "https://nagarajan-portfolio-six.vercel.app",
            githubUrl: "https://github.com/nagarajan14/Nagarajan_portfolio"
        },
        {
            title: "Shackles: Mechanical Inter Symposium Website",
            description: "Responsive symposium website for Oct 2025 event with registration forms, schedule display, and dynamic updates.",
            tech: ["HTML", "CSS", "JavaScript"],
            liveUrl: "#",
            githubUrl: "#"
        },
        {
            title: "Smart Fuel Prediction & Monitoring System",
            description: "Ongoing IoT-integrated solution using real-time sensor data, vehicle speed, and historical metrics to accurately predict distance and optimize fuel consumption.",
            tech: ["IoT Sensors", "Machine Learning", "Python", "Data Analytics"],
            liveUrl: "#",
            githubUrl: "#"
        },
        {
            title: "AI Chatbot",
            description: "An advanced conversational AI chatbot powered by Antigravity and Cloud technologies.",
            tech: ["AI", "Antigravity", "Cloud", "React"],
            liveUrl: "https://aichatbot-smoky-mu.vercel.app",
            githubUrl: "#"
        }
    ];

    return (
        <section id="projects" className="relative py-16 md:py-24 min-h-screen bg-primary z-10 10 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 w-full z-10 relative">
                <motion.div
                    className="text-center mb-12 sm:mb-20 flex flex-col items-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true, margin: "-50px" }}
                >
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-orbitron font-bold text-white mb-2 tracking-wide">
                        FEATURED <span className="text-gold">PROJECTS</span>
                    </h2>
                    <div className="w-16 sm:w-24 h-1 bg-gold rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
                    {projectsData.map((project, index) => (
                        <ProjectCard key={index} project={project} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;

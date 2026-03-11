import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

// Matrix Rain Canvas Component
const MatrixRain = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');

        // Create an artificial element to read width/height via ResizeObserver for responsive canvas
        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        // AI/tech symbols logic
        const chars = '∑π∇λ01AI{}[];:=>&%$#@';
        const charArray = chars.split('');
        const fontSize = 16;
        const columns = Math.ceil(window.innerWidth / fontSize);
        const drops = [];

        // Initialize drops - each column gets a drop starting at top
        for (let i = 0; i < columns; i++) {
            drops[i] = Math.random() * -100; // Start off screen randomly to stagger fall
        }

        const draw = () => {
            // Create trailing effect by filling with semi-transparent black
            ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = '#D4AF37'; // gold text
            ctx.font = `${fontSize}px Orbitron`;

            for (let i = 0; i < drops.length; i++) {
                // Random character
                const text = charArray[Math.floor(Math.random() * charArray.length)];

                ctx.fillText(text, i * fontSize, drops[i] * fontSize);

                // Reset drop if it hits bottom (randomly to prevent uniform reset)
                if (drops[i] * fontSize > canvas.height && Math.random() > 0.98) {
                    drops[i] = 0;
                }

                // Move drop down
                drops[i]++;
            }
        };

        const interval = setInterval(draw, 50); // Speed of rain

        return () => {
            clearInterval(interval);
            window.removeEventListener('resize', resizeCanvas);
        };
    }, []);

    return <canvas ref={canvasRef} className="absolute inset-0 z-0 opacity-[0.04] pointer-events-none" />;
};

const Contact = () => {
    const [headlineGlitch, setHeadlineGlitch] = useState(false);

    // Initial huge glitch on scroll into view
    const handleViewportEnter = () => {
        setHeadlineGlitch(true);
        setTimeout(() => setHeadlineGlitch(false), 800);
    };

    const contactDetails = [
        { icon: Mail, text: "nagarajan1032005@gmail.com", href: "mailto:nagarajan1032005@gmail.com" },
        { icon: Phone, text: "+91 7806958162", href: "tel:+917806958162" },
        { icon: MapPin, text: "7/283, South Street, Thannuthu", href: "#" }
    ];

    const volunteerRoles = [
        { title: "Vice President", org: "Rotaract Club of ACGCET" },
        { title: "Training Coordinator", org: "Placement Cell" }
    ];

    return (
        <section id="contact" className="relative pb-16 md:pb-24 min-h-screen flex flex-col items-center bg-primary z-10 overflow-hidden">

            {/* Matrix Background */}
            <MatrixRain />

            {/* VOLUNTEERSHIP SECTION INJECTED ABOVE CONTACT INTENTIONALLY AS REQUESTED */}
            <div className="w-full relative z-10 flex flex-col items-center justify-center py-16 md:py-24 border-b border-gold/10">

                {/* Large Faded text background */}
                <motion.div
                    className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden"
                    animate={{ y: [50, -50] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                    <span className="text-[100px] sm:text-[150px] md:text-[250px] font-orbitron font-bold text-gold opacity-[0.04] whitespace-nowrap">LEADER</span>
                </motion.div>

                <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center w-full z-10">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 1 }}
                        viewport={{ once: true }}
                        className="mb-10 md:mb-16"
                    >
                        <h2 className="text-xs sm:text-sm font-orbitron text-gold tracking-[0.3em] uppercase mb-4">Volunteering</h2>
                        <div className="w-12 h-1 bg-gold rounded-full mx-auto"></div>
                    </motion.div>

                    <div className="space-y-8 md:space-y-12">
                        {volunteerRoles.map((role, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scaleY: 0 }}
                                whileInView={{ opacity: 1, scaleY: 1 }}
                                transition={{ duration: 0.5, delay: idx * 0.2 }}
                                viewport={{ once: true }}
                                className="relative overflow-hidden group"
                            >
                                {/* Horizontal glitch wipe effect handled mostly via framer variants on entry */}
                                <h3 className="text-2xl sm:text-3xl md:text-5xl font-orbitron font-bold text-white mb-2 tracking-wide group-hover:text-gold transition-colors duration-300">
                                    {role.title}
                                </h3>
                                <p className="text-base sm:text-xl md:text-2xl font-inter text-gold-muted uppercase tracking-widest">
                                    {role.org}
                                </p>

                                {/* Visual hover line */}
                                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-gold group-hover:w-1/2 transition-all duration-500 mt-4 block"></span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>


            {/* ACTUAL CONTACT SECTION */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 w-full z-10 pt-16 md:pt-24">
                <motion.div
                    className="text-center mb-10 md:mb-16"
                    onViewportEnter={handleViewportEnter}
                    viewport={{ once: true, margin: "-50px" }}
                >
                    <h2 className={`text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-orbitron font-bold text-white mb-4 sm:mb-6 tracking-tight relative inline-block ${headlineGlitch ? 'animate-glitch' : ''}`}>
                        Let's Build Something <span className="text-gold">Intelligent</span>

                        {headlineGlitch && (
                            <>
                                <span className="absolute top-0 left-0 -ml-[5px] text-glitch-red mix-blend-screen w-full h-full block">Let's Build Something <span className="text-gold">Intelligent</span></span>
                                <span className="absolute top-0 left-0 ml-[5px] text-glitch-cyan mix-blend-screen w-full h-full block">Let's Build Something <span className="text-gold">Intelligent</span></span>
                            </>
                        )}
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mt-8 md:mt-12 items-start max-w-5xl mx-auto">

                    {/* Contact Info */}
                    <div className="flex flex-col space-y-6 sm:space-y-8 md:space-y-10">
                        {contactDetails.map((detail, idx) => (
                            <motion.a
                                href={detail.href}
                                key={idx}
                                className="flex items-center gap-4 sm:gap-6 group hover-none pointer-events-auto"
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <div className="relative shrink-0">
                                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-black/50 border border-gold/30 flex items-center justify-center text-gold group-hover:bg-gold/10 transition-colors z-10 relative">
                                        <detail.icon size={20} className="sm:w-6 sm:h-6" />
                                    </div>
                                    {/* Pulse ring animation on hover via pseudo el/motion */}
                                    <div className="absolute inset-0 rounded-full border border-gold opacity-0 group-hover:animate-[ping_1.5s_cubic-bezier(0,0,0.2,1)_infinite] z-0"></div>
                                </div>
                                <span className="text-gray-300 font-inter text-sm sm:text-base md:text-lg group-hover:text-white transition-colors break-all sm:break-normal">
                                    {detail.text}
                                </span>
                            </motion.a>
                        ))}
                    </div>

                    {/* Minimal Form */}
                    <motion.form
                        action="mailto:nagarajan1032005@gmail.com"
                        method="POST"
                        encType="text/plain"
                        className="flex flex-col space-y-4 sm:space-y-6"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <div className="relative group/input">
                            <input
                                type="text"
                                name="name"
                                placeholder="Name"
                                className="w-full bg-black/40 border-b border-white/20 px-3 sm:px-4 py-3 sm:py-4 text-white focus:outline-none focus:border-gold transition-colors font-inter text-sm sm:text-base placeholder:text-gray-600 z-10 relative peer"
                                required
                            />
                            {/* Scanline sweeps on focus via adjacent sibling selector simulation */}
                            <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-gold peer-focus:w-full transition-all duration-500 ease-out z-20"></div>
                        </div>

                        <div className="relative group/input">
                            <input
                                type="email"
                                name="email"
                                placeholder="Email"
                                className="w-full bg-black/40 border-b border-white/20 px-3 sm:px-4 py-3 sm:py-4 text-white focus:outline-none focus:border-gold transition-colors font-inter text-sm sm:text-base placeholder:text-gray-600 z-10 relative peer"
                                required
                            />
                            <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-gold peer-focus:w-full transition-all duration-500 ease-out z-20"></div>
                        </div>

                        <div className="relative group/input">
                            <textarea
                                name="message"
                                placeholder="Message"
                                rows="4"
                                className="w-full bg-black/40 border-b border-white/20 px-3 sm:px-4 py-3 sm:py-4 text-white focus:outline-none focus:border-gold transition-colors font-inter text-sm sm:text-base placeholder:text-gray-600 z-10 relative peer resize-none"
                                required
                            ></textarea>
                            <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-gold peer-focus:w-full transition-all duration-500 ease-out z-20"></div>
                        </div>

                        <button
                            type="submit"
                            className="mt-2 sm:mt-4 px-6 sm:px-8 py-3 sm:py-4 bg-black border border-gold text-gold font-orbitron uppercase tracking-widest relative overflow-hidden group hover:text-black transition-colors duration-300 flex items-center justify-center gap-2 sm:gap-3 clickable w-full sm:w-max text-sm sm:text-base"
                        >
                            <span className="relative z-10 flex items-center gap-2">Send Details <Send size={16} /></span>

                            {/* Animated fill gradient moving left to right on hover */}
                            <div className="absolute inset-0 bg-gradient-to-r from-gold via-gold-bright to-gold bg-[length:200%_auto] transform -translate-x-full group-hover:translate-x-0 group-hover:animate-shimmer transition-transform duration-300 ease-out z-0"></div>

                            {/* Click glitch effect injected via CSS active state later if needed */}
                        </button>
                    </motion.form>

                </div>
            </div>
        </section>
    );
};

export default Contact;

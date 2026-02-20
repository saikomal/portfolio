import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiChevronDown } from 'react-icons/fi'
import { SiMedium } from 'react-icons/si'
import './Hero.css'

const roles = [
    'Lead Engineer',
    'Cloud Architect',
    'Full Stack Developer',
    'AI Agent Builder',
]

function Hero() {
    const [roleIndex, setRoleIndex] = useState(0)
    const [displayed, setDisplayed] = useState('')
    const [isDeleting, setIsDeleting] = useState(false)

    useEffect(() => {
        const currentRole = roles[roleIndex]
        let timeout

        if (!isDeleting && displayed.length < currentRole.length) {
            timeout = setTimeout(() => setDisplayed(currentRole.slice(0, displayed.length + 1)), 80)
        } else if (!isDeleting && displayed.length === currentRole.length) {
            timeout = setTimeout(() => setIsDeleting(true), 2000)
        } else if (isDeleting && displayed.length > 0) {
            timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40)
        } else if (isDeleting && displayed.length === 0) {
            setIsDeleting(false)
            setRoleIndex((prev) => (prev + 1) % roles.length)
        }

        return () => clearTimeout(timeout)
    }, [displayed, isDeleting, roleIndex])

    return (
        <section className="hero" id="hero">
            <div className="hero__bg-grid" />
            <div className="hero__bg-orbs">
                <div className="hero__orb hero__orb--1" />
                <div className="hero__orb hero__orb--2" />
                <div className="hero__orb hero__orb--3" />
            </div>

            <div className="hero__container container">
                <motion.div
                    className="hero__content"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                >
                    <motion.p
                        className="hero__greeting"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                    >
                        <span className="hero__wave">👋</span> Hello, I'm
                    </motion.p>

                    <motion.h1
                        className="hero__name"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.6 }}
                    >
                        Sai Komal <span className="gradient-text">Pendela</span>
                    </motion.h1>

                    <motion.div
                        className="hero__role-wrapper"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6, duration: 0.5 }}
                    >
                        <span className="hero__role-prefix">{'> '}</span>
                        <span className="hero__role-text">{displayed}</span>
                        <span className="hero__cursor">|</span>
                    </motion.div>

                    <motion.p
                        className="hero__tagline"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8, duration: 0.5 }}
                    >
                        7+ years building enterprise-scale systems at <strong>Deloitte</strong> & <strong>Zoho</strong>.
                        Passionate about cloud architecture, building <strong>AI Agents</strong> that don't take over the world (yet), and crafting solutions that actually work in production.
                    </motion.p>

                    <motion.div
                        className="hero__actions"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1, duration: 0.5 }}
                    >
                        <a href="#experience" className="hero__btn hero__btn--primary">
                            View My Work
                        </a>
                        <a href="#contact" className="hero__btn hero__btn--secondary">
                            Get In Touch
                        </a>
                    </motion.div>

                    <motion.div
                        className="hero__socials"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.2, duration: 0.5 }}
                    >
                        <a href="https://github.com/saikomal" target="_blank" rel="noopener noreferrer" className="hero__social-link" aria-label="GitHub">
                            <FiGithub />
                        </a>
                        <a href="https://www.linkedin.com/in/saikomal" target="_blank" rel="noopener noreferrer" className="hero__social-link" aria-label="LinkedIn">
                            <FiLinkedin />
                        </a>
                        <a href="https://saikomalpendela.medium.com/" target="_blank" rel="noopener noreferrer" className="hero__social-link" aria-label="Medium">
                            <SiMedium />
                        </a>
                    </motion.div>
                </motion.div>

                <motion.div
                    className="hero__visual"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                >
                    <div className="hero__code-window">
                        <div className="hero__code-header">
                            <span className="hero__code-dot hero__code-dot--red" />
                            <span className="hero__code-dot hero__code-dot--yellow" />
                            <span className="hero__code-dot hero__code-dot--green" />
                            <span className="hero__code-title">developer.js</span>
                        </div>
                        <pre className="hero__code-body">
                            <code>
                                {`const saiKomal = {
  role: "Lead Engineer",
  company: "Deloitte",
  skills: [
    "GCP", "Java",
    "Spring Boot", "AI Agents",
    "React", "Python"
  ],
  passion: "Taming unruly code",
  coffee: true ☕
};`}
                            </code>
                        </pre>
                    </div>
                </motion.div>
            </div>

            <motion.a
                href="#about"
                className="hero__scroll-indicator"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 0.5 }}
            >
                <span>Scroll Down</span>
                <FiChevronDown className="hero__scroll-arrow" />
            </motion.a>
        </section>
    )
}

export default Hero

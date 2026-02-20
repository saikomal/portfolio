import { motion } from 'framer-motion'
import { FiMail, FiGithub, FiLinkedin, FiSend } from 'react-icons/fi'
import { SiMedium } from 'react-icons/si'
import SectionTitle from './SectionTitle'
import './Contact.css'

const socials = [
    { icon: <FiGithub />, label: 'GitHub', url: 'https://github.com/saikomal', handle: '@saikomal' },
    { icon: <FiLinkedin />, label: 'LinkedIn', url: 'https://www.linkedin.com/in/saikomal', handle: '/in/saikomal' },
    { icon: <SiMedium />, label: 'Medium', url: 'https://saikomalpendela.medium.com/', handle: '@saikomal' },
]

function Contact() {
    return (
        <section className="contact section" id="contact">
            <div className="container">
                <SectionTitle title="Get In Touch" subtitle="Contact" />

                <div className="contact__content">
                    <motion.div
                        className="contact__main"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="contact__email-card">
                            <div className="contact__email-icon">
                                <FiMail />
                            </div>
                            <div className="contact__email-text">
                                <h3 className="contact__email-heading">Let's Build Something Great</h3>
                                <p className="contact__email-desc">
                                    Whether it's discussing new opportunities, deploying autonomous AI agents,
                                    or debating the optimal amount of coffee required for a major release,
                                    my inbox is always open. Let's build something awesome!
                                </p>
                                <motion.a
                                    href="mailto:saikomalpendela@gmail.com"
                                    className="contact__email-link"
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    <FiSend className="contact__email-link-icon" />
                                    saikomalpendela@gmail.com
                                </motion.a>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="contact__socials"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <h3 className="contact__socials-title">Find Me Online</h3>
                        <div className="contact__socials-grid">
                            {socials.map((social, i) => (
                                <motion.a
                                    key={i}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="contact__social-card"
                                    whileHover={{ y: -5, scale: 1.02 }}
                                    transition={{ type: 'spring', stiffness: 300 }}
                                >
                                    <div className="contact__social-icon">{social.icon}</div>
                                    <div className="contact__social-info">
                                        <span className="contact__social-label">{social.label}</span>
                                        <span className="contact__social-handle">{social.handle}</span>
                                    </div>
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default Contact

import { motion } from 'framer-motion'
import { FiExternalLink, FiServer, FiDatabase, FiSmartphone } from 'react-icons/fi'
import SectionTitle from './SectionTitle'
import './Projects.css'

const projects = [
    {
        title: 'Digi Mart Application',
        role: 'Full Stack Developer',
        period: 'Dec 2019 – May 2022',
        location: 'Chennai, TN',
        description:
            'A "BMS for Businesses" providing a platform for small shopkeepers to take products online for local customers. Designed and developed the complete back-end from database schema to REST microservices in Spring Boot.',
        features: [
            'Complete backend architecture from scratch',
            'Database schema design to production REST APIs',
            'Spring Boot microservices architecture',
            'Platform for local business digitization',
        ],
        tech: ['Spring Boot', 'Java', 'REST APIs', 'SQL', 'Microservices'],
        icon: <FiSmartphone />,
        gradient: 'linear-gradient(135deg, #f77f00, #fcbf49)',
    },
]

function Projects() {
    return (
        <section className="projects section" id="projects">
            <div className="container">
                <SectionTitle title="Featured Projects" subtitle="My Work" />

                <div className="projects__grid">
                    {projects.map((project, i) => (
                        <motion.div
                            key={i}
                            className="projects__card"
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-50px' }}
                            transition={{ duration: 0.6, delay: i * 0.15 }}
                            whileHover={{ y: -5 }}
                        >
                            <div className="projects__card-accent" style={{ background: project.gradient }} />

                            <div className="projects__card-header">
                                <div className="projects__card-icon" style={{ background: project.gradient }}>
                                    {project.icon}
                                </div>
                                <div>
                                    <h3 className="projects__card-title">{project.title}</h3>
                                    <p className="projects__card-role">
                                        {project.role} · {project.period}
                                    </p>
                                </div>
                            </div>

                            <p className="projects__card-desc">{project.description}</p>

                            <div className="projects__features">
                                {project.features.map((feature, j) => (
                                    <div key={j} className="projects__feature">
                                        <span className="projects__feature-dot" />
                                        {feature}
                                    </div>
                                ))}
                            </div>

                            <div className="projects__card-tech">
                                {project.tech.map((t, j) => (
                                    <span key={j} className="projects__tech-tag">{t}</span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Projects

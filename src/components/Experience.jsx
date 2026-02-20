import { motion } from 'framer-motion'
import { FiMapPin, FiCalendar } from 'react-icons/fi'
import SectionTitle from './SectionTitle'
import './Experience.css'

const experiences = [
    {
        company: 'Deloitte',
        project: 'Sustainability Reporting',
        role: 'Lead Engineer',
        period: 'May 2024 – Present',
        location: 'Hyderabad, TG',
        color: '#f77f00',
        bullets: [
            'Led a team of 20+ developers to build a product from scratch using Angular and Python',
            'Architected the entire GCP infrastructure for multiple environments, ensuring performance and scalability',
            'Recognized multiple times as a top impactor for consistently meeting release deadlines',
            'Coordinated cross-functional teams for seamless integration and deployment of new features',
        ],
        tags: ['Angular', 'Python', 'GCP', 'Leadership', 'Architecture'],
    },
    {
        company: 'Deloitte',
        project: 'Health Care',
        role: 'Senior Software Engineer',
        period: 'June 2021 – April 2024',
        location: 'Bangalore, KA',
        color: '#fcbf49',
        bullets: [
            'Designed and implemented scalable APIs and background workers using Spring Boot',
            'Optimized Hibernate in existing Spring Boot microservices, eliminating N+1 issues and reducing duplicate DB calls',
        ],
        tags: ['Spring Boot', 'Hibernate', 'Java', 'APIs', 'Microservices'],
    },
    {
        company: 'Zoho',
        project: 'Privileged Access Manager',
        role: 'Platform Developer',
        period: 'May 2019 – June 2021',
        location: 'Chennai, TN',
        color: '#d62828',
        bullets: [
            'Developed a C# application for privilege elevation with a micro-service for password retrieval',
            'Created DLLs and PowerShell scripts for managing IIS servers',
            'Built a communication bridge between Spring Boot micro-services and C# DLLs for Windows server operations',
            'Ported a custom AES encryption library to C++, Go, Java, and Python',
            'Designed a Node.js CLI tool for command-line operations, including password rotation and batch jobs',
        ],
        tags: ['C#', 'Spring Boot', 'Node.js', 'C++', 'Go', 'PowerShell'],
    },
]

function Experience() {
    return (
        <section className="experience section" id="experience">
            <div className="container">
                <SectionTitle title="Professional Journey" subtitle="Experience" />

                <div className="experience__timeline">
                    {experiences.map((exp, i) => (
                        <motion.div
                            key={i}
                            className="experience__item"
                            initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: '-50px' }}
                            transition={{ duration: 0.6, delay: i * 0.15 }}
                        >
                            <div className="experience__dot" style={{ background: exp.color }} />
                            <div className="experience__connector" />

                            <div className="experience__card">
                                <div className="experience__card-header">
                                    <div className="experience__company-info">
                                        <span className="experience__company" style={{ color: exp.color }}>
                                            {exp.company}
                                        </span>
                                        <h3 className="experience__role">{exp.role}</h3>
                                        <p className="experience__project">{exp.project}</p>
                                    </div>
                                    <div className="experience__meta">
                                        <span className="experience__period">
                                            <FiCalendar /> {exp.period}
                                        </span>
                                        <span className="experience__location">
                                            <FiMapPin /> {exp.location}
                                        </span>
                                    </div>
                                </div>

                                <ul className="experience__bullets">
                                    {exp.bullets.map((bullet, j) => (
                                        <li key={j} className="experience__bullet">{bullet}</li>
                                    ))}
                                </ul>

                                <div className="experience__tags">
                                    {exp.tags.map((tag, j) => (
                                        <span key={j} className="experience__tag" style={{ borderColor: exp.color + '40' }}>
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Experience

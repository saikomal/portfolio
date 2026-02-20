import { motion } from 'framer-motion'
import { SiGooglecloud, SiJavascript, SiPython, SiSpringboot, SiAngular, SiReact, SiNodedotjs, SiDocker, SiMongodb, SiHibernate, SiSnowflake, SiOpenai } from 'react-icons/si'
import { FaJava, FaDatabase, FaServer, FaRobot, FaBrain } from 'react-icons/fa'
import { FiCloud, FiCode, FiLayout, FiDatabase } from 'react-icons/fi'
import SectionTitle from './SectionTitle'
import './Skills.css'

const skillCategories = [
    {
        title: 'Cloud & Infrastructure',
        icon: <FiCloud />,
        color: '#4285f4', // Google Blue
        skills: [
            { name: 'GCP', icon: <SiGooglecloud /> },
            { name: 'Docker', icon: <SiDocker /> },
            { name: 'Windows Servers', icon: <FaServer /> },
            { name: 'IIS', icon: <FaServer /> },
        ]
    },
    {
        title: 'Backend & Architecture',
        icon: <FiCode />,
        color: '#6db33f', // Spring Green
        skills: [
            { name: 'Java', icon: <FaJava /> },
            { name: 'Spring Boot', icon: <SiSpringboot /> },
            { name: 'Python', icon: <SiPython /> },
            { name: 'Node.js', icon: <SiNodedotjs /> },
            { name: 'C++ / Go', icon: <FiCode /> },
            { name: 'Hibernate', icon: <SiHibernate /> },
        ]
    },
    {
        title: 'AI & Data Engineering',
        icon: <FiDatabase />,
        color: '#fcbf49', // Sunflower Gold
        skills: [
            { name: 'AI Agents', icon: <FaRobot /> },
            { name: 'LLMs', icon: <FaBrain /> },
            { name: 'LangChain', icon: <SiOpenai /> },
            { name: 'SQL', icon: <FaDatabase /> },
            { name: 'MongoDB', icon: <SiMongodb /> },
            { name: 'Snowflake', icon: <SiSnowflake /> },
        ]
    },
    {
        title: 'Frontend & UI',
        icon: <FiLayout />,
        color: '#f77f00', // Vivid Tangerine
        skills: [
            { name: 'React', icon: <SiReact /> },
            { name: 'Angular', icon: <SiAngular /> },
            { name: 'JavaScript', icon: <SiJavascript /> },
        ]
    }
]

const softSkills = [
    'Communication', 'Problem Solving', 'Team Leadership',
    'Fast Learner', 'Project Management', 'Credibility'
]

const containerVariants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.1 }
    }
}

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
}

function Skills() {
    return (
        <section className="skills section" id="skills">
            <div className="container">
                <SectionTitle title="Technical Arsenal" subtitle="My Expertise" />

                <motion.div
                    className="skills__categories"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-50px' }}
                >
                    {skillCategories.map((category, i) => (
                        <motion.div
                            key={category.title}
                            className="skills__category-card"
                            variants={itemVariants}
                        >
                            <div className="skills__category-header">
                                <div className="skills__category-icon" style={{ color: category.color, backgroundColor: `${category.color}15` }}>
                                    {category.icon}
                                </div>
                                <h3 className="skills__category-title">{category.title}</h3>
                            </div>

                            <div className="skills__list">
                                {category.skills.map((skill) => (
                                    <div key={skill.name} className="skills__pill">
                                        <span className="skills__pill-icon" style={{ color: category.color }}>
                                            {skill.icon}
                                        </span>
                                        <span className="skills__pill-name">{skill.name}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                <motion.div
                    className="skills__soft"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <div className="skills__soft-container">
                        <h3 className="skills__soft-title">Leadership & Soft Skills</h3>
                        <div className="skills__soft-grid">
                            {softSkills.map((skill, i) => (
                                <motion.span
                                    key={i}
                                    className="skills__soft-badge"
                                    whileHover={{ scale: 1.05, borderColor: '#f77f00', color: '#f77f00' }}
                                >
                                    {skill}
                                </motion.span>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section >
    )
}

export default Skills

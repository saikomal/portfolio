import { motion } from 'framer-motion'
import { FiAward, FiStar, FiGitBranch, FiTrendingUp } from 'react-icons/fi'
import SectionTitle from './SectionTitle'
import './Achievements.css'

const achievements = [
    {
        icon: <FiAward />,
        title: 'GCP Professional Database Engineer',
        description: 'Google Cloud certified in designing, building, and managing cloud database solutions.',
        type: 'Certification',
        color: '#4285f4',
    },
    {
        icon: <FiAward />,
        title: 'Snowflake Core Certified',
        description: 'Certified expertise in Snowflake\'s cloud data platform for data warehousing and analytics.',
        type: 'Certification',
        color: '#29b5e8',
    },
    {
        icon: <FiGitBranch />,
        title: 'Open Source Contributor',
        description: 'Active contributions to major open-source projects including Hibernate and jQuery.',
        type: 'Open Source',
        color: '#f77f00',
    },
    {
        icon: <FiStar />,
        title: 'Employee of the Month',
        description: 'Awarded for delivering a critical release shortly after onboarding at the organization.',
        type: 'Recognition',
        color: '#fcbf49',
    },
    {
        icon: <FiTrendingUp />,
        title: '1st Place — Hackathon Winner',
        description: 'Won 1st place among 20 teams in a Project Week (Hackathon) at Hashedin by Deloitte.',
        type: 'Competition',
        color: '#d62828',
    },
]

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } }
}

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
}

function Achievements() {
    return (
        <section className="achievements section" id="achievements">
            <div className="container">
                <SectionTitle title="Achievements & Certifications" subtitle="Milestones" />

                <motion.div
                    className="achievements__grid"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-50px' }}
                >
                    {achievements.map((item, i) => (
                        <motion.div
                            key={i}
                            className="achievements__card"
                            variants={itemVariants}
                            whileHover={{ y: -5, scale: 1.02 }}
                        >
                            <div className="achievements__card-accent" style={{ background: item.color }} />
                            <div className="achievements__icon" style={{ color: item.color, borderColor: item.color + '30' }}>
                                {item.icon}
                            </div>
                            <span className="achievements__type" style={{ color: item.color }}>{item.type}</span>
                            <h3 className="achievements__title">{item.title}</h3>
                            <p className="achievements__desc">{item.description}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}

export default Achievements

import { motion } from 'framer-motion'
import { FiBookOpen, FiAward, FiCode } from 'react-icons/fi'
import SectionTitle from './SectionTitle'
import './About.css'

const stats = [
    { icon: <FiCode />, value: '7+', label: 'Years Experience' },
    { icon: <FiBookOpen />, value: '20+', label: 'Team Members Led' },
    { icon: <FiAward />, value: '2', label: 'Cloud Certifications' },
]

function About() {
    return (
        <section className="about section" id="about">
            <div className="container">
                <SectionTitle title="About Me" subtitle="Who I Am" />

                <div className="about__grid">
                    <motion.div
                        className="about__text"
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ duration: 0.6 }}
                    >
                        <p className="about__intro">
                            I'm a <strong>Lead Engineer</strong> currently at <strong>Deloitte</strong>,
                            where I architect enterprise-grade platforms across the full stack and occasionally
                            teach <strong>AI Agents</strong> how to behave themselves. With <strong>7+ years</strong> of hands-on experience,
                            I've led teams of 20+ engineers and delivered products from a blank canvas to production reality without losing my sanity.
                        </p>
                        <p>
                            My journey began at <strong>Zoho</strong> as a Platform Developer, building bridges between Spring Boot microservices
                            and Windows systems, and porting encryption libraries so securely that even I sometimes forget the keys.
                            At Deloitte, I progressed from Senior Software Engineer to Lead Engineer by optimizing performance bottlenecks,
                            designing scalable APIs, and building GCP infrastructures that don't catch fire under load.
                        </p>
                        <p>
                            I hold a <strong>B.Tech in Computer Science</strong> from <strong>KL University</strong>
                            with a <strong>9/10 GPA</strong> (my parents were thrilled), and I am a certified <strong>GCP Professional
                                Database Engineer</strong> and <strong>Snowflake Core</strong> professional.
                        </p>

                        <div className="about__highlights">
                            <div className="about__highlight">
                                <span className="about__highlight-icon">🎯</span>
                                <span>Recognized multiple times as a top impactor</span>
                            </div>
                            <div className="about__highlight">
                                <span className="about__highlight-icon">🏆</span>
                                <span>Hackathon winner at Hashedin by Deloitte</span>
                            </div>
                            <div className="about__highlight">
                                <span className="about__highlight-icon">🌐</span>
                                <span>Open-source contributor to Hibernate & jQuery</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="about__stats"
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        {stats.map((stat, i) => (
                            <motion.div
                                key={i}
                                className="about__stat-card"
                                whileHover={{ y: -5, scale: 1.02 }}
                                transition={{ type: 'spring', stiffness: 300 }}
                            >
                                <div className="about__stat-icon">{stat.icon}</div>
                                <div className="about__stat-value">{stat.value}</div>
                                <div className="about__stat-label">{stat.label}</div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default About

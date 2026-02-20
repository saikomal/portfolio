import { motion } from 'framer-motion'
import './SectionTitle.css'

function SectionTitle({ title, subtitle, light = false }) {
    return (
        <motion.div
            className={`section-title ${light ? 'section-title--light' : ''}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
        >
            <span className="section-title__label">{subtitle}</span>
            <h2 className="section-title__heading">{title}</h2>
            <div className="section-title__line">
                <span className="section-title__dot" />
            </div>
        </motion.div>
    )
}

export default SectionTitle

import { FiGithub, FiLinkedin, FiHeart } from 'react-icons/fi'
import { SiMedium } from 'react-icons/si'
import './Footer.css'

function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer__content">
                    <div className="footer__brand">
                        <a href="#" className="footer__logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                            <span className="footer__logo-bracket">&lt;</span>
                            <span className="footer__logo-name">Sai Komal</span>
                            <span className="footer__logo-bracket">/&gt;</span>
                        </a>
                        <p className="footer__tagline">Lead Engineer · AI Agent Builder · Cloud Architect</p>
                    </div>

                    <div className="footer__socials">
                        <a href="https://github.com/saikomal" target="_blank" rel="noopener noreferrer" className="footer__social" aria-label="GitHub">
                            <FiGithub />
                        </a>
                        <a href="https://www.linkedin.com/in/saikomal" target="_blank" rel="noopener noreferrer" className="footer__social" aria-label="LinkedIn">
                            <FiLinkedin />
                        </a>
                        <a href="https://saikomalpendela.medium.com/" target="_blank" rel="noopener noreferrer" className="footer__social" aria-label="Medium">
                            <SiMedium />
                        </a>
                    </div>
                </div>

                <div className="footer__bottom">
                    <p className="footer__copyright">
                        &copy; {new Date().getFullYear()} Sai Komal Pendela. Built with <FiHeart className="footer__heart" /> and React.
                    </p>
                </div>
            </div>
        </footer>
    )
}

export default Footer

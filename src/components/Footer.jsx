import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="app-footer">
            <div className="footer-container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <div className="footer-brand-icon">
                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <circle cx="12" cy="12" r="4" fill="currentColor" />
                                <path d="M12 2v2M12 20v2M2 12h2M20 12h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                <path d="M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                            </svg>
                        </div>
                        <span className="footer-brand-text">Hava Durumu</span>
                    </div>

                    <div className="footer-links">
                        <Link to="/" className="footer-link">Ana Sayfa</Link>
                        <span className="footer-divider">•</span>
                        <a
                            href="https://open-meteo.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="footer-link"
                        >
                            API: Open-Meteo
                        </a>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p className="footer-copyright">
                        © {currentYear} Hava Durumu. Tüm hakları saklıdır.
                    </p>
                    <p className="footer-note">
                        Hava durumu verileri Open-Meteo API tarafından sağlanmaktadır.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

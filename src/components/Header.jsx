import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useWeather } from '../context/WeatherContext';
import './Header.css';

const Header = () => {
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();
    const { weatherInfo } = useWeather();

    // Detay sayfasında mıyız kontrol et
    const isDetailPage = location.pathname.startsWith('/city/');

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Detay sayfasında ve scroll yapıldıysa şehir/derece göster
    const showWeatherInfo = isDetailPage && scrolled && weatherInfo;

    const getBrandText = () => {
        if (showWeatherInfo) {
            return `${weatherInfo.cityName} ${Math.round(weatherInfo.temperature)}°`;
        }
        return 'Hava Durumu';
    };

    return (
        <header className={`app-header ${scrolled ? 'scrolled' : ''}`}>
            <div className="header-container">
                <Link to="/" className="header-brand">
                    <div className="brand-icon">
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="12" cy="12" r="4" fill="currentColor" />
                            <path d="M12 2v2M12 20v2M2 12h2M20 12h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                            <path d="M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                    </div>
                    <span className={`brand-text ${showWeatherInfo ? 'weather-info' : ''}`}>
                        {getBrandText()}
                    </span>
                </Link>

                <nav className="header-nav">
                    <Link
                        to="/"
                        className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
                    >
                        Ana Sayfa
                    </Link>
                </nav>
            </div>
        </header>
    );
};

export default Header;

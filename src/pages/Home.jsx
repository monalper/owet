
import React, { useState, useEffect } from 'react';
import { searchCities } from '../api/weatherApi';
import WeatherCard from '../components/WeatherCard';
import '../components/Home.css';

const DEFAULT_CITIES = [
    { name: 'Istanbul', latitude: 41.0082, longitude: 28.9784 },
    { name: 'Ankara', latitude: 39.9199, longitude: 32.8543 },
    { name: 'Izmir', latitude: 38.4189, longitude: 27.1287 },
];

const Home = () => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [savedCities, setSavedCities] = useState(() => {
        const saved = localStorage.getItem('weatherCities');
        return saved ? JSON.parse(saved) : DEFAULT_CITIES;
    });

    useEffect(() => {
        localStorage.setItem('weatherCities', JSON.stringify(savedCities));
    }, [savedCities]);

    useEffect(() => {
        const delayDebounceFn = setTimeout(async () => {
            if (query.trim().length > 2) {
                const cities = await searchCities(query);
                setResults(cities);
            } else {
                setResults([]);
            }
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [query]);

    const addCity = (city) => {
        if (!savedCities.some(c => c.name === city.name)) { // Simple duplicate check
            setSavedCities([...savedCities, {
                name: city.name,
                latitude: city.latitude,
                longitude: city.longitude,
                country: city.country
            }]);
        }
        setQuery('');
        setResults([]);
    };

    return (
        <div className="home-container">
            <div className="search-section">
                <input
                    type="text"
                    className="search-input"
                    placeholder="Şehir ara..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
                {results.length > 0 && (
                    <div className="search-results">
                        {results.map((city) => (
                            <div
                                key={city.id}
                                className="search-result-item"
                                onClick={() => addCity(city)}
                            >
                                {city.name}, {city.country}
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <h2 className="section-title">Şehirlerim</h2>
            <div className="cards-grid">
                {savedCities.map((city, index) => (
                    <WeatherCard key={`${city.name}-${index}`} city={city} />
                ))}
            </div>
        </div>
    );
};

export default Home;

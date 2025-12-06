import React, { createContext, useContext, useState } from 'react';

const WeatherContext = createContext();

export const WeatherProvider = ({ children }) => {
    const [weatherInfo, setWeatherInfo] = useState(null);

    const setDetailPageInfo = (cityName, temperature) => {
        setWeatherInfo({ cityName, temperature });
    };

    const clearDetailPageInfo = () => {
        setWeatherInfo(null);
    };

    return (
        <WeatherContext.Provider value={{ weatherInfo, setDetailPageInfo, clearDetailPageInfo }}>
            {children}
        </WeatherContext.Provider>
    );
};

export const useWeather = () => {
    const context = useContext(WeatherContext);
    if (!context) {
        throw new Error('useWeather must be used within a WeatherProvider');
    }
    return context;
};

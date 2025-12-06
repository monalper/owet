import React, { useEffect, useState } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { getWeatherDetails, getIconType } from '../api/weatherApi';
import { useWeather } from '../context/WeatherContext';
import WeatherIcon from '../components/WeatherIcon';
import HourlyForecast from '../components/HourlyForecast';
import { IoArrowBack, IoRainy } from 'react-icons/io5';
import '../components/CityDetail.css';

const CityDetail = () => {
    const { cityName } = useParams();
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const { setDetailPageInfo, clearDetailPageInfo } = useWeather();
    const lat = searchParams.get('lat');
    const lon = searchParams.get('lon');

    const [weatherData, setWeatherData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            if (lat && lon) {
                setLoading(true);
                const data = await getWeatherDetails(lat, lon);
                setWeatherData(data);
                setLoading(false);
            }
        };
        fetchData();
    }, [lat, lon]);

    // Sayfa yüklendiğinde context'e bilgi ekle, ayrıldığında temizle
    useEffect(() => {
        if (weatherData && cityName) {
            setDetailPageInfo(cityName, weatherData.current_weather.temperature);
        }

        return () => {
            clearDetailPageInfo();
        };
    }, [weatherData, cityName, setDetailPageInfo, clearDetailPageInfo]);

    if (loading) return <div className="detail-container">Yükleniyor...</div>;
    if (!weatherData) return <div className="detail-container">Veri alınamadı</div>;

    const { current_weather, daily, hourly } = weatherData;
    const currentIcon = getIconType(current_weather.weathercode);

    // Process hourly data - get next 24 hours
    const now = new Date();
    const currentHourIndex = hourly.time.findIndex(t => new Date(t) >= now);
    const startIndex = currentHourIndex >= 0 ? currentHourIndex : 0;

    // Get current hour precipitation
    const currentPrecipitation = hourly.precipitation_probability?.[startIndex] || 0;

    const hourlyChartData = hourly.time.slice(startIndex, startIndex + 24).map((time, i) => {
        const idx = startIndex + i;
        return {
            time: time,
            temperature: hourly.temperature_2m[idx],
            precipitation: hourly.precipitation_probability?.[idx] || 0,
            humidity: hourly.relative_humidity_2m?.[idx] || 0,
            apparentTemp: hourly.apparent_temperature?.[idx] || hourly.temperature_2m[idx],
            weathercode: hourly.weathercode[idx]
        };
    });

    // Process daily data
    const dailyForecast = daily.time.map((time, index) => {
        return {
            date: new Date(time),
            weathercode: daily.weathercode[index],
            maxTemp: daily.temperature_2m_max[index],
            minTemp: daily.temperature_2m_min[index],
            precipProb: daily.precipitation_probability_max?.[index] || 0
        };
    });

    const getDayName = (date) => {
        return date.toLocaleDateString('tr-TR', { weekday: 'long' });
    };

    return (
        <div className="detail-container">
            <button className="back-btn" onClick={() => navigate(-1)}>
                <IoArrowBack /> Geri
            </button>

            <div className="current-weather-section">
                <h1 className="city-name">{cityName}</h1>
                <div className="current-icon">
                    <WeatherIcon type={currentIcon} />
                </div>
                <div className="current-temp">{Math.round(current_weather.temperature)}°</div>
                <div className="current-conditions">
                    <span className="condition-item">Rüzgar: {current_weather.windspeed} km/h</span>
                    <span className="condition-item"><IoRainy /> %{currentPrecipitation}</span>
                </div>
            </div>

            <HourlyForecast hourlyData={hourlyChartData} />

            <h3 className="section-subtitle">7 Günlük Tahmin</h3>
            <div className="daily-forecast">
                {dailyForecast.slice(1, 8).map((day, index) => (
                    <div key={index} className="forecast-row">
                        <div className="forecast-day">{getDayName(day.date)}</div>
                        <div className="forecast-icon">
                            <WeatherIcon type={getIconType(day.weathercode)} />
                        </div>
                        <div className="forecast-precip">
                            %{day.precipProb}
                        </div>
                        <div className="forecast-temps">
                            <span className="max-temp">{Math.round(day.maxTemp)}°</span>
                            <span className="min-temp">{Math.round(day.minTemp)}°</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CityDetail;

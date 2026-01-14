import React, { useState, useEffect } from 'react'
import { getWeather } from '../api/weatherApi'

const Weather = () => {
    const [city, setCity] = useState('')
    const [weather, setWeather] = useState(null)
    const [unit, setUnit] = useState('metric')

    const searchWeather = async () => {
        if (!city.trim()) return
        try {
            const res = await getWeather(city, unit)
            setWeather(res.data)
        } catch (error) {
            alert('City not found')
        }
    }

    useEffect(() => {
        if (weather) {
            searchWeather()
        }
    }, [unit])

    const toggleUnit = () => {
        setUnit(unit === 'metric' ? 'imperial' : 'metric')
    }

    return (
        <div className="weather-container">
            <h2>Weather App</h2>

            <input
                type="text"
                placeholder="Enter city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
            />

            <button onClick={searchWeather}>Search</button>
            <button onClick={toggleUnit}>
                Switch to {unit === 'metric' ? '°F' : '°C'}
            </button>

            {weather && (
                <div className="weather-card">
                    <h3>{weather.name}</h3>
                    <p>
                        Temp: {weather.main.temp}°
                        {unit === 'metric' ? 'C' : 'F'}
                    </p>
                    <p>Condition: {weather.weather[0].main}</p>
                    <p>Humidity: {weather.main.humidity}%</p>
                </div>
            )}
        </div>
    )
}

export default Weather

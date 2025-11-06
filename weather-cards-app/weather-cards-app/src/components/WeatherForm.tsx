import React, { useState } from 'react';

const WeatherForm = ({ onAddCard }) => {
    const [city, setCity] = useState('');
    const [country, setCountry] = useState('');
    const [unit, setUnit] = useState('C');
    const [temperature, setTemperature] = useState('');
    const [feelsLike, setFeelsLike] = useState('');
    const [condition, setCondition] = useState('');
    const [humidity, setHumidity] = useState('');
    const [wind, setWind] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!city) {
            alert('City is required');
            return;
        }
        if (isNaN(humidity) || isNaN(wind) || isNaN(temperature) || isNaN(feelsLike)) {
            alert('Humidity, Wind, Temperature, and Feels Like must be numbers');
            return;
        }

        const newCard = {
            city,
            country,
            unit,
            temperature: parseFloat(temperature),
            feelsLike: parseFloat(feelsLike),
            condition,
            humidity: parseFloat(humidity),
            wind: parseFloat(wind),
            lastUpdated: new Date().toISOString(),
        };

        onAddCard(newCard);
        resetForm();
    };

    const resetForm = () => {
        setCity('');
        setCountry('');
        setUnit('C');
        setTemperature('');
        setFeelsLike('');
        setCondition('');
        setHumidity('');
        setWind('');
    };

    return (
        <form onSubmit={handleSubmit} className="weather-form">
            <div>
                <label>
                    City:
                    <input type="text" value={city} onChange={(e) => setCity(e.target.value)} required />
                </label>
            </div>
            <div>
                <label>
                    Country:
                    <input type="text" value={country} onChange={(e) => setCountry(e.target.value)} />
                </label>
            </div>
            <div>
                <label>
                    Unit:
                    <select value={unit} onChange={(e) => setUnit(e.target.value)}>
                        <option value="C">Celsius</option>
                        <option value="F">Fahrenheit</option>
                    </select>
                </label>
            </div>
            <div>
                <label>
                    Temperature:
                    <input type="number" value={temperature} onChange={(e) => setTemperature(e.target.value)} />
                </label>
            </div>
            <div>
                <label>
                    Feels Like:
                    <input type="number" value={feelsLike} onChange={(e) => setFeelsLike(e.target.value)} />
                </label>
            </div>
            <div>
                <label>
                    Condition:
                    <input type="text" value={condition} onChange={(e) => setCondition(e.target.value)} />
                </label>
            </div>
            <div>
                <label>
                    Humidity (%):
                    <input type="number" value={humidity} onChange={(e) => setHumidity(e.target.value)} />
                </label>
            </div>
            <div>
                <label>
                    Wind Speed:
                    <input type="number" value={wind} onChange={(e) => setWind(e.target.value)} />
                </label>
            </div>
            <button type="submit">Add</button>
        </form>
    );
};

export default WeatherForm;
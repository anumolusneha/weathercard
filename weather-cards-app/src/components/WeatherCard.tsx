import React from 'react';
import { WeatherCardProps } from '../types';

const WeatherCard: React.FC<WeatherCardProps> = ({
  city,
  country,
  temperature,
  feelsLike,
  condition,
  humidity,
  windSpeed,
  unit,
  lastUpdated,
  onRemove,
}) => {
  const getConditionIcon = () => {
    switch (condition.toLowerCase()) {
      case 'sunny':
        return <SunIcon />;
      case 'rain':
        return <RainIcon />;
      case 'fog':
        return <FogIcon />;
      default:
        return <SunIcon />;
    }
  };

  return (
    <div className="weather-card">
      <div className="weather-card-header">
        <h2>{`${city}, ${country}`}</h2>
        <button onClick={onRemove}>Remove</button>
      </div>
      <div className="weather-card-body">
        <h1>{`${temperature}°${unit}`}</h1>
        <p>Feels like: {`${feelsLike}°${unit}`}</p>
        <p>Condition: {condition} {getConditionIcon()}</p>
        <p>Humidity: {humidity}%</p>
        <p>Wind: {`${windSpeed} ${unit === 'C' ? 'km/h' : 'mph'}`}</p>
        <p>Last updated: {lastUpdated}</p>
      </div>
    </div>
  );
};

export default WeatherCard;
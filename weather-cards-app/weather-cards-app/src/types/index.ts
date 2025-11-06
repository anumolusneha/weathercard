export interface WeatherCard {
    city: string;
    country: string;
    temperature: number;
    unit: 'C' | 'F';
    feelsLike: number;
    condition: string;
    humidity: number;
    windSpeed: number;
    windUnit: 'km/h' | 'mph';
    lastUpdated: Date;
}
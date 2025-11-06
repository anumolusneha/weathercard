import React, { useState } from 'react';
import WeatherForm from './components/WeatherForm';
import CardGrid from './components/CardGrid';
import EmptyState from './components/EmptyState';
import useLocalStorage from './hooks/useLocalStorage';

const App = () => {
  const [weatherCards, setWeatherCards] = useLocalStorage('weatherCards', []);

  const addCard = (card) => {
    setWeatherCards([...weatherCards, card]);
  };

  const removeCard = (index) => {
    const newCards = weatherCards.filter((_, i) => i !== index);
    setWeatherCards(newCards);
  };

  const clearCards = () => {
    setWeatherCards([]);
  };

  return (
    <div className="app">
      <WeatherForm onAddCard={addCard} />
      {weatherCards.length > 0 ? (
        <CardGrid cards={weatherCards} onRemoveCard={removeCard} />
      ) : (
        <EmptyState />
      )}
      <button onClick={clearCards} className="clear-button">Clear All</button>
    </div>
  );
};

export default App;
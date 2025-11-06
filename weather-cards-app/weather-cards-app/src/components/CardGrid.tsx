import React from 'react';
import WeatherCard from './WeatherCard';
import EmptyState from './EmptyState';
import { WeatherCardData } from '../types';

interface CardGridProps {
  cards: WeatherCardData[];
  onRemoveCard: (id: string) => void;
}

const CardGrid: React.FC<CardGridProps> = ({ cards, onRemoveCard }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
      {cards.length === 0 ? (
        <EmptyState />
      ) : (
        cards.map((card) => (
          <WeatherCard key={card.id} card={card} onRemoveCard={onRemoveCard} />
        ))
      )}
    </div>
  );
};

export default CardGrid;
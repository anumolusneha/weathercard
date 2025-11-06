import React from 'react';

const EmptyState: React.FC = () => {
    return (
        <div className="empty-state">
            <h2>No Weather Cards Available</h2>
            <p>Start by adding a weather card using the form above.</p>
            <p>Enter the city, country, and weather details to create your own cards!</p>
        </div>
    );
};

export default EmptyState;
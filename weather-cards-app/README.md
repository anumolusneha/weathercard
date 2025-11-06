# Weather Cards App

## Overview
The Weather Cards App is a simple and elegant React application that allows users to manually enter weather details for different cities. The app displays this information in a responsive grid of cards, which persist across page reloads using local storage.

## Features
- Enter weather details including City, Country, Temperature, Feels Like, Condition, Humidity, and Wind.
- Add weather cards to the grid.
- Remove individual weather cards.
- Clear all weather cards with a confirmation step.
- Responsive design that adapts to different screen sizes.
- User-friendly empty state when no cards are present.

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm (Node package manager)

### Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd weather-cards-app
   ```
3. Install the dependencies:
   ```
   npm install
   ```

### Running the Application
To start the development server, run:
```
npm run dev
```
Open your browser and navigate to `http://localhost:3000` to view the application.

### Project Structure
- `src/main.tsx`: Entry point of the application.
- `src/App.tsx`: Main application component managing state.
- `src/components`: Contains all React components for the application.
- `src/hooks`: Custom hooks for managing local storage.
- `src/icons`: Icon components for different weather conditions.
- `src/utils`: Utility functions for formatting data.
- `src/types`: TypeScript interfaces for the data model.

### Usage
1. Fill out the weather form at the top of the page.
2. Click "Add" to create a new weather card.
3. Hover over a card to see the option to remove it.
4. Use the "Clear All" button to remove all cards with confirmation.

### Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

### License
This project is licensed under the MIT License. See the LICENSE file for details.
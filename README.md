# Weather App

A simple React weather application built with Vite and Material UI. The app lets users search for a city and displays current weather details using the OpenWeather API.

## Features

- Search weather by city name
- Fetch latitude and longitude from OpenWeather Geocoding API
- Fetch current weather using latitude and longitude
- Display temperature, minimum temperature, maximum temperature, humidity, description, and feels-like temperature
- Show different weather images and icons for hot, cold, and rainy conditions
- Basic error message for invalid city names

## Tech Stack

- React
- Vite
- Material UI
- OpenWeather API

## What I Learned

- How to create a React project using Vite
- How to break an app into reusable components
- How to use React state with the `useState` hook
- How to pass data between components using props
- How to handle form input in React
- How to call an external API using `fetch`
- How to work with async and await in JavaScript
- How to display API data dynamically in the UI
- How to use Material UI components like `TextField`, `Button`, and `Card`
- How to show conditional images and icons based on weather data
- How to handle errors when a city is not found
- Why API keys should be protected in real-world projects

## Project Structure

```text
src/
  App.jsx
  WeatherApp.jsx
  SearchBox.jsx
  InfoBox.jsx
  main.jsx
```

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL shown in the terminal, usually:

```text
http://localhost:5173
```

## API Setup

This project uses the OpenWeather API. The API key and geocoding API URL are currently configured inside:

```text
src/SearchBox.jsx
```

```js
const API_KEY = 'your_api_key_here';
const API_URL = 'https://api.openweathermap.org/geo/1.0/direct';
```

Replace `your_api_key_here` with your own OpenWeather API key.

## Available Scripts

Run the app in development mode:

```bash
npm run dev
```

Build the app for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Run ESLint:

```bash
npm run lint
```

## Notes

- The app uses Celsius by passing `units=metric` to the weather API.
- If a city is not found, the app shows an error message.
- For production projects, avoid hardcoding API keys in frontend files. Use a backend server or serverless function to keep secrets private.

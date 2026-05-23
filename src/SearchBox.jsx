import './SeacrchBox.css';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from 'react';


export default function SearchBox({ updateWeatherInfo }) {
    const [city, setCity] = useState('');
    const [error, setError] = useState(false);

    const API_KEY = import.meta.env.VITE_API_KEY;
    const API_URL = import.meta.env.VITE_API_URL;

    const getWeatherInfo = async () => {
        try{
            let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}`);
            let data = await response.json();
            let lat = data[0].lat;
            let lon = data[0].lon;
            let weatherResponse = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);
            let weatherData = await weatherResponse.json();
    
            let result = {
                city: city,
                temp: weatherData.main.temp,
                temp_min: weatherData.main.temp_min,
                temp_max: weatherData.main.temp_max,
                humidity: weatherData.main.humidity,
                description: weatherData.weather[0].description,
                feels_like: weatherData.main.feels_like,
            }
            console.log(result);
            return result;
        } catch (err) {
            console.log('Error fetching weather info:', err);
            throw err;
        }
    }

    const handleCityChange = (e) => {
        setCity(e.target.value);
    };

    const handleSubmit = async (e) => {
        try{
            e.preventDefault();
            console.log('City:', city);
            const weatherInfo = await getWeatherInfo();
            updateWeatherInfo(weatherInfo);
            setCity('');
        } catch (err) {
            setError(true);
            setCity('');
            console.log('Error fetching weather info:', err);
        }

    };

    return (
        <>
        <div className="search-box">
            <form onSubmit={handleSubmit}>
                <TextField label="City Name" variant="outlined" required value={city} onChange={handleCityChange} />
                <br /> <br />
                <Button variant="contained" type="submit">
                    Send
                </Button>
                {error && <p style={{ color: 'red' }}>No such place exists. Please try again.</p>}
            </form>
        </div>
        </>
    );
}

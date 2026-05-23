import { useState } from 'react';

import SearchBox from './SearchBox';
import InfoBox from './InfoBox';

export default function WeatherApp() {

    const [weatherInfo, setWeatherInfo] = useState({
        city: 'Wonderland',
        temp: '25.05',
        temp_min: '25.05',
        temp_max: '25.05',
        humidity: '47',
        description: 'haze',
        feels_like: '24.84',
    });

    const updateWeatherInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    };





    return (
        <div style={{ textAlign: 'center' }}>
            <h1>Weather App</h1>
            <SearchBox updateWeatherInfo={updateWeatherInfo} />
            <InfoBox weatherInfo={weatherInfo} />
        </div>
    )
}
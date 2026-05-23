import "./InfoBox.css";

import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';


import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';


export default function InfoBox({ weatherInfo }) {

    const HOT_IMG_URL = "https://plus.unsplash.com/premium_photo-1666273145291-3a6323d4388f?q=80&w=1183&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

    const COLD_IMG_URL = "https://images.unsplash.com/photo-1519863436079-8436f74be632?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

    const RAINY_IMG_URL = "https://images.unsplash.com/photo-1496034663057-6245f11be793?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";




    return (
        <div className="info-box">
            <h2>Weather Info</h2>
            <div className="cardCont">
                <Card sx={{ maxWidth: 345 }}>
                    <CardMedia
                        sx={{ height: 140 }}
                        image={weatherInfo.humidity > 80 ? RAINY_IMG_URL : weatherInfo.temp > 25 ? HOT_IMG_URL : COLD_IMG_URL}
                        title="green iguana"
                        />
                    <CardContent>
                        <Typography gutterBottom variant="h5" component="div">
                            {weatherInfo.city} {weatherInfo.humidity > 80 ? <ThunderstormIcon /> : weatherInfo.temp > 20 ? <SunnyIcon /> : <AcUnitIcon />}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }} component="span">
                            <p>Temperature: {weatherInfo.temp}°C</p>
                            <p>Humidity: {weatherInfo.humidity}%</p>
                            <p>Minimum Temperature: {weatherInfo.temp_min}°C</p>
                            <p>Maximum Temperature: {weatherInfo.temp_max}°C</p>
                            <p>The weather can be describe as <b><i>{weatherInfo.description}</i></b> and Feels like {weatherInfo.feels_like}°C</p>
                        </Typography>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
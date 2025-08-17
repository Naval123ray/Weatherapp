import SearchBox from './searchbox';
import InfoBox from './infoBox';
import "./weatherapp.css";
import { useState } from 'react';
export default function WeatherApp(){
    const [weatherInfo, setweatherInfo]=useState({
        city: "infoCity",
        feelsLike: 39.45,
        humidity: 47,
        temp: 33.7,
        tempMax: 33.7,
        tempMin: 33.7,
         weather: "haze",
    });
    let updateInfo=(newInfo)=>{
setweatherInfo(newInfo);
    }
    return(
        <div className='weather'> 
            <h2>Weather App by Delta</h2>
             <SearchBox updateInfo={updateInfo}/>
    <InfoBox info={weatherInfo}/>
        </div>
    )
}
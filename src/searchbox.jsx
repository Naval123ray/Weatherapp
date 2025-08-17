import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./searchbox.css";
import { useState } from 'react';

export default function SearchBox({updateInfo}) {
     const [city, setCity] = useState("");
     let [error, setError]=useState(false);
    const API_URL = "https://api.openweathermap.org/data/2.5/weather?"
    const API_KEY= "43ec853068c827e34072f4b7dacc3e53";
   
    let getWeatherInfo = async ()=>{
        try{
 let response = 
        await fetch(`${API_URL}q=${city}
             &appid=${API_KEY}&units=metric`);
         let jsonResponse = await response.json();
         console.log(jsonResponse);
         let result={
            city: city,
            temp: jsonResponse.main.temp,
            tempMin: jsonResponse.main.temp_min,
            tempMax: jsonResponse.main.temp_max,
            humudity:jsonResponse.main.humudity,
            feelsLike: jsonResponse.main.feels_like,
            weather: jsonResponse.weather[0].description,

         };
         console.log(result)
         return result;
        } catch(err){
          throw err;  
        }
       
    };

    const handleChange = (eve) => {
        setCity(eve.target.value);
    };

    const handleSubmit = async(eve) => {
        try{
 eve.preventDefault();
        console.log(city);
        setCity("");
       let newInfo= await getWeatherInfo();
       updateInfo(newInfo)
        } catch(err){
setError(true);
        }
       
    };

    return (
        <div className='searchbox'>
            
            <form onSubmit={handleSubmit}>
                <TextField
                    id="City"
                    label="City Name"
                    variant="outlined"
                    required
                    value={city}
                    onChange={handleChange}
                />
                <br /><br />
                <Button variant="contained" type="submit">Search</Button>
                {error && <p style={{color:"red"}}> no such place exists </p>}
            </form>
        </div>
    );
}

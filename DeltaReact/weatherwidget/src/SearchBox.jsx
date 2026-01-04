import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from 'react';

export default function SearchBox({updateInfo}){
    let [city, setCity]=useState("");
    const API_URL = "http://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "8adeab6eb8c5297a09a6a2a848f6fecf"

    let getweatherInfo= async() => {
        let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        let jsonResponse= await response.json();
        console.log(jsonResponse);
        let result = {
            city: city,
            temp: jsonResponse.main.temp,
            tempMin: jsonResponse.main.temp_min,
            tempMax: jsonResponse.main.temp_max,
            humidity: jsonResponse.main.humidity,
            feelsLike: jsonResponse.main.feels_like,
            weather: jsonResponse.weather[0].description,
        };
        console.log(result);
        return result;
    };
    

    let handleChane=(evt)=>{
        setCity(evt.target.value);
    };

    let handleSubmit=async (evt)=>{
        evt.preventDefault();
        console.log(city);
        setCity("");
        let newInfo= await getWeatherInfo();
        updateInfo(newInfo);

    };

    return (
        <div className='SearchBox'>
            <form onSubmit={handleSubmit}>
            <TextField id="outlined-basic" label="Outlined" variant="outlined" required value={city} onChange={handleChange}/>
            <br></br>
            <Button variant="contained" type="Submit">Search</Button>
            </form>
        </div>
    )
}
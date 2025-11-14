import { useState} from "react";
import axios from "axios";

type WeatherProps={
    name: string;
    main:{
        temp:number;
        humidity: number;
    };
    weather:{
        description: string;
        icon: string;
    }[];
}

const API_KEY = "384cc916eecd1c1425dbcd63160d8301";

const WeatherComponent = () =>{
    const [city,setCity]= useState("");
    const[weather, setWeather] = useState<WeatherProps|null>(null);
    const[loading,setLoading] = useState(false);
    const [error, setError] = useState("");

        const fetchWeather = async()=>{
            if(!city ) return;
            setLoading(true);
            setError("");
            try{
                const {data} = await axios.get<WeatherProps>( `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`)
                setWeather(data);
          }catch(error){
            setError("City not found");
            setWeather(null);
          }finally{
            setLoading(false);
          }
        }

        return(
            <>
            <div className="max-w-md mx-auto p-4 mt-10 bg-white rounded shadow text-center">
                <input type="text"
                value={city}
                onChange={(e)=>setCity(e.target.value)}
                placeholder="Enter city"
                className="border p-2 rounded w-full mb-4"
                />
                <button onClick={fetchWeather} className="bg-blue-400 hover:bg-blue-500 rounded shadow-2xl text-white px-4 py-2">
                    {loading?"Loading..":"Get Weather"}
                </button>
                {error && <p className="text-red-500" mt-4>{error}</p>}
                {weather && (
                    <div className="mt-6">
                        <h2 className="text-xl font-bold">{weather.name}</h2>
                        <p>{weather.weather[0].description}</p>
                        <p>Temp:{weather.main.temp}°C</p>
                        <p>Humidity:{weather.main.humidity}</p>
                    </div>
                )}
            </div>
            </>
        )
}

export default WeatherComponent;


import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";


function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]); 

  const API_KEY = "e83b6808dbf976c0a0b1e688a55ef2cf";

  const getWeather = async () => {
    if (!city){
        toast(" Please Enter city name");
        return;

    } 
    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      setWeather(res.data);
      
      
    } catch (err) {
      setWeather(null);
      toast.error("City not found");
    }
  }

  const getForecast = async () => {
    if (!city) return;
    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}`
      );
      
      setForecast(res.data.list); 
      
    } catch (err) {
      console.error("Forecast error:", err);
      setForecast([]);
    }
  }

  const Time = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-none p-6 rounded-2xl shadow-xl w-full max-w-3xl">
        <h1 className="text-2xl font-bold text-center mb-4">Weather App</h1>

        <div className="flex flex-col sm:flex-row gap-2 mb-4">
          <input
            type="text"
            placeholder="Enter city"
            className="flex-1 border rounded-md p-2"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && getWeather()}
          />
          <div className="flex gap-2 justify-center">
          <button
            onClick={getWeather}
            className="bg-blue-400 hover:bg-blue-600 text-white px-4 py-2 rounded-md"
          >
            Search
          </button>
          <button
            onClick={getForecast}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md"
          >
            Forecast
          </button>
          </div>
        </div>

        {weather && (
          <div className="text-center">
            <h2 className="text-xl font-semibold mb-1">
              {weather.name}   
            </h2>
            <p className="text-gray-600 mb-2">
              {new Date().toLocaleDateString()} |{" "}
              {new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>

            <img
              className="w-20 h-20 mx-auto"
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt="weather icon"
            />

            <p className="text-3xl font-bold">
              {Math.round(weather.main.temp)}°C
            </p>
            <p className="capitalize text-gray-700">
              {weather.weather[0].description}
            </p>

            <div className="grid grid-cols-3 gap-4 text-sm mt-4">
              <div className="bg-blue-200 p-2 rounded-md">
                <p>Humidity</p>
                <p className="font-bold">{weather.main.humidity}%</p>
              </div>
              <div className="bg-blue-200 p-2 rounded-md">
                <p>Wind</p>
                <p className="font-bold">{weather.wind.speed} m/s</p>
              </div>
              <div className="bg-blue-200 p-2 rounded-md">
                <p>Pressure</p>
                <p className="font-bold">{weather.main.pressure} hPa</p>
              </div>
              <div className="bg-blue-200 p-2 rounded-md">
                <p>Sunrise</p>
                <p className="font-bold">{Time(weather.sys.sunrise)}</p>
              </div>
              <div className="bg-blue-200 p-2 rounded-md">
                <p>Sunset</p>
                <p className="font-bold">{Time(weather.sys.sunset)}</p>
              </div>
            </div>
          </div>
        )}

        {/* Forecast Section */}
        {forecast.length > 0 && (
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 text-center">
            {forecast.slice(0, 20).map((forecastItem, index) => (
              <div
                key={index}
                className="bg-blue-500 p-4 rounded-xl shadow-md text-white"
              >
                <h3 className="font-semibold">
                  
                  {forecastItem.dt_txt}

                </h3>
                <img
                  src={`https://openweathermap.org/img/wn/${forecastItem.weather[0].icon}@2x.png`}
                  alt={forecastItem.weather[0].description}
                  className="mx-auto"
                />
                <p className="capitalize">{forecastItem.weather[0].description}</p>
                <p className="text-xl font-bold">
                  {Math.round(forecastItem.main.temp)}°C
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
export default Weather;
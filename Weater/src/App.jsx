import { useState } from "react";
import "./index.css"; 
import weatherImage from "./assets/weather.jpg";
import sunnyImage from "./assets/sunny.jpg";
import cloudyImage from "./assets/cloudy.jpg"; 
import rainImage from "./assets/rain.jpg";
import snowImage from "./assets/snow.jpg";
import thunderImage from "./assets/thunder.jpg";

function App() {
  const [City, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_key = "0b3eac2c1f0e458897653039260201";

  const fetchWeather = async () => {
    if (!City) {
      setError("Please enter the city");
      return;
    }

    try {
      const response = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${API_key}&q=${City}`
      );
      const data = await response.json();

      if (data.error) {
        setError(data.error.message);
        setWeather(null);
        return;
      } else {
        setWeather(data);
        setError("");
      }
    } catch (error) {
      setError("Failed to fetch weather data. Please try again.");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      fetchWeather();
    }
  };
  const weatherBackgrounds = {
  sunny: sunnyImage,
  clear: sunnyImage,
  cloud: cloudyImage,
  rain: rainImage,
  drizzle: rainImage,
  snow: snowImage,
  thunder: thunderImage,
};

  
  const getBackgroundStyle = () => {
    if (!weather) {
      return {
        backgroundImage: "url(${weatherImage})", 
        backgroundSize: "cover",
        backgroundPosition: "center",
      };
    }

    const condition = weather.current.condition.text.toLowerCase();
    for (const key in weatherBackgrounds) {
      if (condition.includes(key)) {
        return {
          backgroundImage: `url(${weatherBackgrounds[key]})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        };
      }
    }

    return {
      backgroundImage: "url(assets/weather.jpg)", 
      backgroundSize: "cover",
      backgroundPosition: "center",
    };  
    

  }
  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100vw",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "background 0.5s ease",
        ...getBackgroundStyle(),
      }}
    >
      <div className="container">
        <h1>Weather App</h1>
        <input
          type="text"
          value={City}
          placeholder="Please enter city"
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={handleKeyPress}
        />
        <button onClick={fetchWeather}>🔍︎</button>
        {error && <p className="error">{error}</p>}
        {weather && (
          <div className="weather">
            <h2>
              {weather.location.name}, {weather.location.region}
            </h2>
            <p>Temperature: {weather.current.temp_c}°C</p>
            <p>Condition: {weather.current.condition.text}</p>
            <p>Humidity: {weather.current.humidity}%</p>
            <p>Wind: {weather.current.wind_kph} Km/h</p>
          </div>
        )}
      </div>
     </div>
  );
}

export default App;

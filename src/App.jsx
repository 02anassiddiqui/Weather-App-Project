import axios from "axios";
import { useState } from "react";
import SearchBox from "./components/SearchBox";
import WeatherCard from "./components/WeatherCard";
import ForecastList from "./components/ForecastList";

function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);

  const apiKey = "079caaf51cb73811382574ce75e23b0d"

  const fetchWeather = async (city) => {
    try {
      setLoading(true);

      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`
      );

      const data = res.data;
      const today = data.list[0];

      setWeather({
        city: data.city.name,
        temp: today.main.temp,
        desc: today.weather[0].description,
        humidity: today.main.humidity,
        wind: today.wind.speed,
      });

      const daily = data.list
        .filter((item) => item.dt_txt.includes("12:00:00"))
        .map((day) => ({
          date: new Date(day.dt_txt).toLocaleDateString("en-US", {
            weekday: "short",
          }),
          temp: Math.round(day.main.temp),
          desc: day.weather[0].description,
          icon: day.weather[0].icon,
        }));

      setForecast(daily);
    } catch (error) {
      alert("City not found!");
    } finally {
      setLoading(false);
    }
  };

  return (
      <div className="min-h-screen bg-gradient-to-br from-[#F5EDE3] via-[#E9DCC7] to-[#D6C3A1] flex flex-col items-center px-5">

      <div className="flex w-full items-center justify-between">
        <h1 className="text-blue-500 text-2xl font-bold mt-10">🌦️ Weather Forecast</h1>
        <SearchBox onSearch={fetchWeather} />
      </div>

      {loading ? (
        <p className="text-black mt-6">Loading...</p>
      ) : (
        <>
          <WeatherCard weather={weather} />
          <ForecastList forecast={forecast} />
        </>
      )}
    </div>
  );
}

export default App;

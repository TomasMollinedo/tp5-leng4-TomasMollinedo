import { useEffect, useState } from "react";
import axios from "axios";

function API() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    const apiKey = "66918f83e4bd44a98e3232505250710";
    const ciudad = "Salta";
    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${ciudad}&lang=es`;

    axios.get(url)
      .then((response) => {
        setWeather(response.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p style={{ textAlign: "center" }}>Cargando datos del clima...</p>;
  if (error) return <p style={{ textAlign: "center", color: "red" }}>{error}</p>;
  if (!weather) return null;
  console.log("Datos de la API sin current",weather);
  console.log("Datos de la API con current",weather.current);
  return (
    <div>
      <h1>Clima actual en {weather.location.name} ☀️</h1>

      <div>
        <img
          src={weather.current.condition.icon}
          alt={weather.current.condition.text}
        />
        <p><strong>Condición:</strong> {weather.current.condition.text}</p>
        <p><strong>Temperatura:</strong> {weather.current.temp_c} °C</p>
        <p><strong>Sensación térmica:</strong> {weather.current.feelslike_c} °C</p>
        <p><strong>Humedad:</strong> {weather.current.humidity}%</p>
        <p><strong>Viento:</strong> {weather.current.wind_kph} km/h</p>
        <p><strong>Última actualización:</strong> {weather.current.last_updated}</p>
      </div>
    </div>
  );
}

export default API;
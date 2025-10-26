import React, { useState } from "react";
import { TextField, Button, Card, CardContent, Typography } from "@mui/material";

export default function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;


  const handleSearch = async () => {
    if (!city) return;
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      );
      const data = await response.json();
      if (data.cod === 200) {
        setWeather({
          name: data.name,
          temp: data.main.temp,
          description: data.weather[0].description,
        });
        setError("");
      } else {
        setError("City not found!");
        setWeather(null);
      }
    } catch (err) {
      setError("Error fetching weather data");
      setWeather(null);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <Typography variant="h4" gutterBottom>
        Weather App
      </Typography>
      <div style={{ marginBottom: "20px" }}>
        <TextField
          label="Enter City"
          variant="outlined"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <Button
          variant="contained"
          style={{ marginLeft: "10px" }}
          onClick={handleSearch}
        >
          Search
        </Button>
      </div>

      {error && <Typography color="error">{error}</Typography>}

      {weather && (
        <Card style={{ maxWidth: "400px", margin: "0 auto" }}>
          <CardContent>
            <Typography variant="h5">{weather.name}</Typography>
            <Typography variant="h6">{weather.temp} °C</Typography>
            <Typography>{weather.description}</Typography>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

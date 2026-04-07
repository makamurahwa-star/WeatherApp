import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Cloud } from "lucide-react";
import SearchBar from "./SearchBar";
import CurrentWeatherCard from "./CurrentWeatherCard";
import HourlyForecast from "./HourlyForecast";
import DailyForecast from "./DailyForecast";
import { fetchWeather, WeatherData, GeoResult } from "@/lib/weather";

const DEFAULT_CITY: GeoResult = {
  name: "Harare",
  country: "Zimbabwe",
  latitude: -17.8292,
  longitude: 31.0522,
  admin1: "Harare",
};

export default function WeatherDashboard() {
  const [city, setCity] = useState<GeoResult>(DEFAULT_CITY);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetchWeather(city.latitude, city.longitude).then((data) => {
      if (!cancelled) {
        setWeather(data);
        setLoading(false);
      }
    });
    return () => { cancelled = true; };
  }, [city]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 backdrop-blur-md bg-background/80 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl gradient-sky flex items-center justify-center">
              <Cloud className="w-5 h-5 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-display font-bold text-foreground">WeatherPulse</h1>
          </div>
          <SearchBar onSelect={setCity} />
        </div>
      </header>

      {/* Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        {loading ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-32 gap-4"
          >
            <div className="w-12 h-12 border-3 border-primary border-t-transparent rounded-full animate-spin" />
            <p className="text-sm text-muted-foreground">Loading weather data…</p>
          </motion.div>
        ) : weather ? (
          <>
            <CurrentWeatherCard
              weather={weather.current}
              cityName={city.name}
              country={`${city.admin1 ? city.admin1 + ", " : ""}${city.country}`}
            />
            <HourlyForecast hourly={weather.hourly} />
            <DailyForecast daily={weather.daily} />
          </>
        ) : null}
      </main>
    </div>
  );
}

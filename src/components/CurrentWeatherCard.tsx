import { motion } from "framer-motion";
import { Droplets, Wind, Eye, Gauge, Sun, Thermometer } from "lucide-react";
import { CurrentWeather, getWeatherInfo, getWindDirection } from "@/lib/weather";

interface Props {
  weather: CurrentWeather;
  cityName: string;
  country: string;
}

export default function CurrentWeatherCard({ weather, cityName, country }: Props) {
  const info = getWeatherInfo(weather.weatherCode, weather.isDay);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card weather-glow p-6 sm:p-8"
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <h2 className="text-lg font-display font-semibold text-foreground">{cityName}</h2>
          <p className="text-sm text-muted-foreground">{country}</p>
          <p className="text-sm text-primary font-medium">{info.label}</p>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-6xl sm:text-7xl">{info.icon}</span>
          <div>
            <p className="text-5xl sm:text-6xl font-display font-bold text-foreground tracking-tight">
              {Math.round(weather.temperature)}°
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Feels like {Math.round(weather.feelsLike)}°C
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-8">
        {[
          { icon: Droplets, label: "Humidity", value: `${weather.humidity}%`, color: "text-rain" },
          { icon: Wind, label: "Wind", value: `${Math.round(weather.windSpeed)} km/h ${getWindDirection(weather.windDirection)}`, color: "text-cloud" },
          { icon: Gauge, label: "Pressure", value: `${Math.round(weather.pressure)} hPa`, color: "text-muted-foreground" },
          { icon: Sun, label: "UV Index", value: `${weather.uvIndex}`, color: "text-sun" },
          { icon: Thermometer, label: "Precipitation", value: `${weather.precipitation} mm`, color: "text-primary" },
          { icon: Eye, label: "Visibility", value: `${weather.visibility} km`, color: "text-foreground" },
        ].map((item) => (
          <div key={item.label} className="bg-secondary/40 rounded-xl p-3 space-y-2">
            <div className="flex items-center gap-2">
              <item.icon className={`w-4 h-4 ${item.color}`} />
              <span className="text-xs text-muted-foreground">{item.label}</span>
            </div>
            <p className="text-sm font-semibold text-foreground">{item.value}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

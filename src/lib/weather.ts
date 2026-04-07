export interface GeoResult {
  name: string;
  country: string;
  latitude: number;
  longitude: number;
  admin1?: string;
}

export interface CurrentWeather {
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  windDirection: number;
  weatherCode: number;
  isDay: boolean;
  uvIndex: number;
  pressure: number;
  visibility: number;
  precipitation: number;
}

export interface DailyForecast {
  date: string;
  tempMax: number;
  tempMin: number;
  weatherCode: number;
  precipitationProbability: number;
  windSpeedMax: number;
  sunrise: string;
  sunset: string;
}

export interface HourlyForecast {
  time: string;
  temperature: number;
  weatherCode: number;
  precipitationProbability: number;
  isDay: boolean;
}

export interface WeatherData {
  current: CurrentWeather;
  daily: DailyForecast[];
  hourly: HourlyForecast[];
  timezone: string;
}

export async function searchCities(query: string): Promise<GeoResult[]> {
  if (query.length < 2) return [];
  const res = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=6&language=en&format=json`
  );
  const data = await res.json();
  return (data.results || []).map((r: any) => ({
    name: r.name,
    country: r.country,
    latitude: r.latitude,
    longitude: r.longitude,
    admin1: r.admin1,
  }));
}

export async function fetchWeather(lat: number, lon: number): Promise<WeatherData> {
  const params = new URLSearchParams({
    latitude: lat.toString(),
    longitude: lon.toString(),
    current: "temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,wind_direction_10m,is_day,surface_pressure,uv_index",
    hourly: "temperature_2m,weather_code,precipitation_probability,is_day",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max,sunrise,sunset",
    timezone: "auto",
    forecast_days: "7",
    forecast_hours: "24",
  });

  const res = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);
  const d = await res.json();

  return {
    timezone: d.timezone,
    current: {
      temperature: d.current.temperature_2m,
      feelsLike: d.current.apparent_temperature,
      humidity: d.current.relative_humidity_2m,
      windSpeed: d.current.wind_speed_10m,
      windDirection: d.current.wind_direction_10m,
      weatherCode: d.current.weather_code,
      isDay: d.current.is_day === 1,
      uvIndex: d.current.uv_index,
      pressure: d.current.surface_pressure,
      visibility: 10,
      precipitation: d.current.precipitation,
    },
    daily: d.daily.time.map((t: string, i: number) => ({
      date: t,
      tempMax: d.daily.temperature_2m_max[i],
      tempMin: d.daily.temperature_2m_min[i],
      weatherCode: d.daily.weather_code[i],
      precipitationProbability: d.daily.precipitation_probability_max[i],
      windSpeedMax: d.daily.wind_speed_10m_max[i],
      sunrise: d.daily.sunrise[i],
      sunset: d.daily.sunset[i],
    })),
    hourly: d.hourly.time.map((t: string, i: number) => ({
      time: t,
      temperature: d.hourly.temperature_2m[i],
      weatherCode: d.hourly.weather_code[i],
      precipitationProbability: d.hourly.precipitation_probability[i],
      isDay: d.hourly.is_day[i] === 1,
    })),
  };
}

export function getWeatherInfo(code: number, isDay: boolean): { label: string; icon: string } {
  const map: Record<number, { label: string; day: string; night: string }> = {
    0: { label: "Clear sky", day: "☀️", night: "🌙" },
    1: { label: "Mainly clear", day: "🌤️", night: "🌙" },
    2: { label: "Partly cloudy", day: "⛅", night: "☁️" },
    3: { label: "Overcast", day: "☁️", night: "☁️" },
    45: { label: "Foggy", day: "🌫️", night: "🌫️" },
    48: { label: "Rime fog", day: "🌫️", night: "🌫️" },
    51: { label: "Light drizzle", day: "🌦️", night: "🌧️" },
    53: { label: "Drizzle", day: "🌦️", night: "🌧️" },
    55: { label: "Dense drizzle", day: "🌧️", night: "🌧️" },
    61: { label: "Light rain", day: "🌦️", night: "🌧️" },
    63: { label: "Rain", day: "🌧️", night: "🌧️" },
    65: { label: "Heavy rain", day: "🌧️", night: "🌧️" },
    71: { label: "Light snow", day: "🌨️", night: "🌨️" },
    73: { label: "Snow", day: "❄️", night: "❄️" },
    75: { label: "Heavy snow", day: "❄️", night: "❄️" },
    80: { label: "Light showers", day: "🌦️", night: "🌧️" },
    81: { label: "Showers", day: "🌧️", night: "🌧️" },
    82: { label: "Heavy showers", day: "⛈️", night: "⛈️" },
    95: { label: "Thunderstorm", day: "⛈️", night: "⛈️" },
    96: { label: "Thunderstorm + hail", day: "⛈️", night: "⛈️" },
    99: { label: "Thunderstorm + hail", day: "⛈️", night: "⛈️" },
  };
  const info = map[code] || { label: "Unknown", day: "🌡️", night: "🌡️" };
  return { label: info.label, icon: isDay ? info.day : info.night };
}

export function getWindDirection(deg: number): string {
  const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  return dirs[Math.round(deg / 45) % 8];
}

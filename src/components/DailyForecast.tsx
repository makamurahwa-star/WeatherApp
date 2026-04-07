import { motion } from "framer-motion";
import { DailyForecast as DailyType, getWeatherInfo } from "@/lib/weather";

interface Props {
  daily: DailyType[];
}

export default function DailyForecast({ daily }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="glass-card p-5"
    >
      <h3 className="text-sm font-display font-semibold text-muted-foreground uppercase tracking-wider mb-4">
        7-Day Forecast
      </h3>
      <div className="space-y-1">
        {daily.map((d, i) => {
          const info = getWeatherInfo(d.weatherCode, true);
          const date = new Date(d.date);
          const dayName = i === 0 ? "Today" : date.toLocaleDateString([], { weekday: "short" });
          const maxTemp = Math.round(d.tempMax);
          const minTemp = Math.round(d.tempMin);

          return (
            <div
              key={d.date}
              className="flex items-center gap-3 py-3 px-3 rounded-xl hover:bg-secondary/30 transition-colors"
            >
              <span className="text-sm text-foreground font-medium w-12">{dayName}</span>
              <span className="text-xl w-8 text-center">{info.icon}</span>
              {d.precipitationProbability > 0 && (
                <span className="text-xs text-rain w-10">{d.precipitationProbability}%</span>
              )}
              {d.precipitationProbability === 0 && <span className="w-10" />}
              <div className="flex-1 flex items-center gap-2">
                <span className="text-sm text-muted-foreground w-8 text-right">{minTemp}°</span>
                <div className="flex-1 h-1.5 rounded-full bg-secondary/50 relative overflow-hidden">
                  <div
                    className="absolute h-full rounded-full gradient-sky"
                    style={{
                      left: `${((minTemp + 10) / 60) * 100}%`,
                      right: `${100 - ((maxTemp + 10) / 60) * 100}%`,
                    }}
                  />
                </div>
                <span className="text-sm font-semibold text-foreground w-8">{maxTemp}°</span>
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

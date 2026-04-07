import { motion } from "framer-motion";
import { HourlyForecast as HourlyType, getWeatherInfo } from "@/lib/weather";

interface Props {
  hourly: HourlyType[];
}

export default function HourlyForecast({ hourly }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="glass-card p-5"
    >
      <h3 className="text-sm font-display font-semibold text-muted-foreground uppercase tracking-wider mb-4">
        Next 24 Hours
      </h3>
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {hourly.map((h, i) => {
          const info = getWeatherInfo(h.weatherCode, h.isDay);
          const time = new Date(h.time);
          const label = i === 0 ? "Now" : time.toLocaleTimeString([], { hour: "2-digit", hour12: true });
          return (
            <div
              key={h.time}
              className="flex flex-col items-center gap-2 min-w-[60px] py-3 px-2 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors"
            >
              <span className="text-xs text-muted-foreground">{label}</span>
              <span className="text-xl">{info.icon}</span>
              <span className="text-sm font-semibold text-foreground">{Math.round(h.temperature)}°</span>
              {h.precipitationProbability > 0 && (
                <span className="text-[10px] text-rain">{h.precipitationProbability}%</span>
              )}
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

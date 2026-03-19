import { Thermometer, Droplets, Wind, Gauge, Eye } from "lucide-react";

const WeatherCard = ({ weather }) => {
  if (!weather) return null;

  return (
    <div className="mt-6 bg-white/20 backdrop-blur-lg p-6 rounded-2xl shadow-lg w-80 text-white mx-auto">
      {/* City */}
      <h2 className="text-2xl font-bold text-center text-base-content">
        {weather.name}
      </h2>

      {/* Temperature */}
      <div className="flex items-center justify-center gap-2 mt-4">
        <Thermometer />
        <p className="text-4xl font-semibold text-base-content">
          {weather.main.temp}°C
        </p>
      </div>

      {/* Description */}
      <p className="text-center text-base-content capitalize mt-2">
        {weather.weather[0].description}
      </p>

      {/* Divider */}
      <div className="border-t border-white/30 my-4"></div>

      {/* Extra Info Grid */}
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div className="flex items-center gap-2">
          <Droplets size={18} />
          <p className="text-base-content">
            Humidity: {weather.main.humidity}%
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Wind size={18} />
          <p className="text-base-content">Wind: {weather.wind.speed} km/h</p>
        </div>

        <div className="flex items-center gap-2">
          <Gauge size={18} />
          <p className="text-base-content">
            Pressure: {weather.main.pressure} hPa
          </p>
        </div>

        <div className="flex items-center gap-2 ">
          <Eye size={18} />
          <p className="text-base-content">
            Visibility: {weather.visibility / 1000} km
          </p>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;

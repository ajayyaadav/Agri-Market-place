import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Cloud, CloudRain, Sun, Wind, Droplet, Eye, Gauge, Sunrise, Sunset } from "lucide-react";

export function Weather() {
  const currentWeather = {
    temp: 28,
    condition: "Partly Cloudy",
    humidity: 65,
    windSpeed: 12,
    pressure: 1013,
    visibility: 10,
    uvIndex: 6,
    sunrise: "6:15 AM",
    sunset: "6:45 PM",
  };

  const hourlyForecast = [
    { time: "Now", temp: 28, condition: "cloudy", rain: 10 },
    { time: "3 PM", temp: 29, condition: "cloudy", rain: 15 },
    { time: "6 PM", temp: 27, condition: "cloudy", rain: 20 },
    { time: "9 PM", temp: 24, condition: "cloudy", rain: 5 },
    { time: "12 AM", temp: 22, condition: "clear", rain: 0 },
    { time: "3 AM", temp: 21, condition: "clear", rain: 0 },
    { time: "6 AM", temp: 20, condition: "clear", rain: 0 },
    { time: "9 AM", temp: 24, condition: "sunny", rain: 0 },
  ];

  const weeklyForecast = [
    { day: "Today", high: 30, low: 22, condition: "Partly Cloudy", rain: 20 },
    { day: "Tomorrow", high: 31, low: 23, condition: "Sunny", rain: 5 },
    { day: "Wednesday", high: 29, low: 21, condition: "Cloudy", rain: 40 },
    { day: "Thursday", high: 27, low: 20, condition: "Rain", rain: 80 },
    { day: "Friday", high: 28, low: 21, condition: "Partly Cloudy", rain: 30 },
    { day: "Saturday", high: 30, low: 22, condition: "Sunny", rain: 10 },
    { day: "Sunday", high: 31, low: 23, condition: "Sunny", rain: 5 },
  ];

  const farmingAdvice = [
    { 
      title: "Good for Field Work", 
      desc: "Current conditions are favorable for planting and harvesting activities.",
      color: "bg-green-50 border-green-200 text-green-800"
    },
    { 
      title: "Moderate UV", 
      desc: "Use sun protection if working outdoors for extended periods.",
      color: "bg-yellow-50 border-yellow-200 text-yellow-800"
    },
    { 
      title: "Rain Expected Thu", 
      desc: "Plan irrigation accordingly. Rain expected in 2 days.",
      color: "bg-blue-50 border-blue-200 text-blue-800"
    },
  ];

  const getWeatherIcon = (condition: string) => {
    switch (condition.toLowerCase()) {
      case "sunny":
        return <Sun className="w-8 h-8 text-yellow-500" />;
      case "rain":
        return <CloudRain className="w-8 h-8 text-blue-500" />;
      case "cloudy":
      case "partly cloudy":
        return <Cloud className="w-8 h-8 text-slate-500" />;
      default:
        return <Cloud className="w-8 h-8 text-slate-500" />;
    }
  };

  const getSmallWeatherIcon = (condition: string) => {
    switch (condition) {
      case "sunny":
        return <Sun className="w-6 h-6 text-yellow-500" />;
      case "cloudy":
        return <Cloud className="w-6 h-6 text-slate-500" />;
      case "clear":
        return <Sun className="w-6 h-6 text-yellow-400" />;
      default:
        return <Cloud className="w-6 h-6 text-slate-500" />;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Weather Information</h1>
        <p className="text-slate-600">Plan your farming activities with accurate weather forecasts</p>
      </div>

      {/* Current Weather */}
      <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-blue-100 mb-2">Current Weather</p>
              <div className="flex items-center gap-4 mb-4">
                {getWeatherIcon(currentWeather.condition)}
                <div>
                  <div className="text-5xl font-bold">{currentWeather.temp}°C</div>
                  <div className="text-xl">{currentWeather.condition}</div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <Droplet className="w-5 h-5" />
                <div>
                  <p className="text-xs text-blue-100">Humidity</p>
                  <p className="font-semibold">{currentWeather.humidity}%</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Wind className="w-5 h-5" />
                <div>
                  <p className="text-xs text-blue-100">Wind</p>
                  <p className="font-semibold">{currentWeather.windSpeed} km/h</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Gauge className="w-5 h-5" />
                <div>
                  <p className="text-xs text-blue-100">Pressure</p>
                  <p className="font-semibold">{currentWeather.pressure} mb</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Eye className="w-5 h-5" />
                <div>
                  <p className="text-xs text-blue-100">Visibility</p>
                  <p className="font-semibold">{currentWeather.visibility} km</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Sunrise className="w-5 h-5" />
                <div>
                  <p className="text-xs text-blue-100">Sunrise</p>
                  <p className="font-semibold">{currentWeather.sunrise}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Sunset className="w-5 h-5" />
                <div>
                  <p className="text-xs text-blue-100">Sunset</p>
                  <p className="font-semibold">{currentWeather.sunset}</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Farming Advice */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {farmingAdvice.map((advice, index) => (
          <Card key={index} className={`border-2 ${advice.color}`}>
            <CardContent className="pt-6">
              <h3 className="font-semibold mb-2">{advice.title}</h3>
              <p className="text-sm">{advice.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Hourly Forecast */}
      <Card>
        <CardHeader>
          <CardTitle>Hourly Forecast</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
            {hourlyForecast.map((hour, index) => (
              <div key={index} className="flex flex-col items-center text-center">
                <p className="text-sm font-medium mb-2">{hour.time}</p>
                {getSmallWeatherIcon(hour.condition)}
                <p className="text-lg font-bold mt-2">{hour.temp}°</p>
                <div className="flex items-center gap-1 text-xs text-blue-600 mt-1">
                  <Droplet className="w-3 h-3" />
                  {hour.rain}%
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 7-Day Forecast */}
      <Card>
        <CardHeader>
          <CardTitle>7-Day Forecast</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {weeklyForecast.map((day, index) => (
              <div 
                key={index} 
                className="flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
              >
                <div className="flex items-center gap-4 flex-1">
                  <p className="font-medium w-24">{day.day}</p>
                  {getWeatherIcon(day.condition)}
                  <p className="text-slate-600 flex-1">{day.condition}</p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2 text-blue-600">
                    <Droplet className="w-4 h-4" />
                    <span className="text-sm">{day.rain}%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{day.high}°</span>
                    <span className="text-slate-500">{day.low}°</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

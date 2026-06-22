import { useState, useEffect } from 'react';
import { Search, MapPin, Wind, Droplets, Eye, Gauge, Loader2, AlertCircle, CloudSun } from 'lucide-react';

function App() {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    // Format current date: e.g., "Thứ Hai, 25 Thg 10"
    const options = { weekday: 'long', day: 'numeric', month: 'short' };
    setCurrentDate(new Date().toLocaleDateString('vi-VN', options));
  }, []);

  const fetchWeather = async (e) => {
    if (e) e.preventDefault();
    if (!city.trim()) return;

    setIsLoading(true);
    setError('');

    try {
      const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=vi`;

      const response = await fetch(url);
      const data = await response.json();

      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('API Key chưa được kích hoạt. Vui lòng đợi thêm khoảng 15-30 phút nhé!');
        }
        throw new Error(data.message || 'Không tìm thấy thành phố, vui lòng thử lại!');
      }

      setWeatherData(data);
    } catch (err) {
      setError(err.message);
      setWeatherData(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative font-sans text-slate-100 overflow-hidden">
      {/* Background Image - Dynamic or Static Sunset */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transition-all duration-1000"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?q=80&w=2065&auto=format&fit=crop')",
          filter: "brightness(0.65)"
        }}
      ></div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        
        {/* Top Navbar */}
        <header className="w-full p-4 md:p-6 lg:px-12 flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-6 bg-black/20 backdrop-blur-md border-b border-white/10">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <CloudSun className="w-8 h-8 text-orange-400" />
            <h1 className="text-2xl font-bold tracking-wide text-white">
              Thời Tiết <span className="font-light">Dashboard</span>
            </h1>
          </div>
          
          <form onSubmit={fetchWeather} className="relative w-full sm:max-w-md group">
            <input 
              type="text" 
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Tìm kiếm thành phố..." 
              className="w-full pl-4 pr-12 py-2.5 rounded-full bg-white/10 backdrop-blur-lg border border-white/20 text-white placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-white/50 focus:bg-white/20 transition-all shadow-lg"
            />
            <button 
              type="submit" 
              disabled={isLoading}
              className="absolute right-1 top-1 bottom-1 px-3 flex items-center justify-center bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors disabled:opacity-50"
            >
              {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
            </button>
          </form>
        </header>

        {/* Main Dashboard Area */}
        <main className="flex-1 w-full max-w-6xl mx-auto p-4 sm:p-6 lg:p-12 flex flex-col items-center justify-center gap-8">
          
          {/* Error Message */}
          {error && (
            <div className="flex items-center gap-3 bg-red-500/20 border border-red-500/50 text-red-100 px-6 py-4 rounded-2xl w-full max-w-lg animate-in fade-in zoom-in duration-300 backdrop-blur-md shadow-xl">
              <AlertCircle className="w-6 h-6 text-red-400 shrink-0" />
              <p className="text-sm md:text-base font-medium">{error}</p>
            </div>
          )}

          {!weatherData && !error && !isLoading && (
            <div className="text-center bg-black/30 backdrop-blur-md p-8 md:p-12 rounded-[2rem] border border-white/10 shadow-2xl animate-in fade-in zoom-in duration-500">
              <CloudSun className="w-16 h-16 text-white/50 mx-auto mb-4" />
              <h2 className="text-2xl font-light text-white">Nhập tên thành phố để xem thời tiết</h2>
            </div>
          )}

          {/* Weather Dashboard Card */}
          {weatherData && (
            <div className="w-full flex flex-col lg:flex-row gap-6 animate-in slide-in-from-bottom-8 fade-in duration-700">
              
              {/* Left Side: Current Weather Highlight */}
              <div className="flex-[1.2] bg-black/40 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 md:p-10 shadow-2xl relative overflow-hidden group flex flex-col justify-between">
                {/* Decorative glow */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-orange-500/20 transition-all duration-700"></div>
                
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-8">
                    <div>
                      <h2 className="text-3xl md:text-4xl font-bold text-white flex items-center gap-2">
                        {weatherData.name}, {weatherData.sys.country}
                        <MapPin className="w-6 h-6 text-red-400" />
                      </h2>
                      <p className="text-slate-300 mt-2 capitalize text-lg font-medium">{currentDate}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-auto">
                    <div>
                      <div className="flex items-start">
                        <span className="text-7xl md:text-8xl font-black text-white tracking-tighter drop-shadow-lg">
                          {Math.round(weatherData.main.temp)}
                        </span>
                        <span className="text-4xl font-light text-white mt-2">°C</span>
                      </div>
                      <p className="text-xl text-slate-100 capitalize mt-4 font-semibold bg-white/10 border border-white/10 inline-block px-5 py-2 rounded-full shadow-inner">
                        {weatherData.weather[0].description}
                      </p>
                    </div>
                    
                    <img 
                      src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@4x.png`} 
                      alt="weather icon" 
                      className="w-32 h-32 md:w-48 md:h-48 drop-shadow-[0_0_25px_rgba(255,255,255,0.3)] hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                </div>
              </div>

              {/* Right Side: Details Grid */}
              <div className="flex-1 grid grid-cols-2 gap-4 md:gap-6">
                {/* Wind */}
                <div className="bg-black/30 backdrop-blur-xl border border-white/10 rounded-[2rem] p-6 flex flex-col justify-center shadow-lg hover:bg-black/40 transition-colors">
                  <div className="flex items-center gap-3 mb-4 text-slate-300">
                    <Wind className="w-6 h-6" />
                    <span className="font-semibold uppercase tracking-wider text-sm">Sức gió</span>
                  </div>
                  <div className="text-3xl font-bold text-white">
                    {weatherData.wind.speed} <span className="text-lg font-normal text-slate-400">m/s</span>
                  </div>
                </div>

                {/* Humidity */}
                <div className="bg-black/30 backdrop-blur-xl border border-white/10 rounded-[2rem] p-6 flex flex-col justify-center shadow-lg hover:bg-black/40 transition-colors">
                  <div className="flex items-center gap-3 mb-4 text-slate-300">
                    <Droplets className="w-6 h-6" />
                    <span className="font-semibold uppercase tracking-wider text-sm">Độ ẩm</span>
                  </div>
                  <div className="text-3xl font-bold text-white">
                    {weatherData.main.humidity} <span className="text-lg font-normal text-slate-400">%</span>
                  </div>
                </div>

                {/* Visibility */}
                <div className="bg-black/30 backdrop-blur-xl border border-white/10 rounded-[2rem] p-6 flex flex-col justify-center shadow-lg hover:bg-black/40 transition-colors">
                  <div className="flex items-center gap-3 mb-4 text-slate-300">
                    <Eye className="w-6 h-6" />
                    <span className="font-semibold uppercase tracking-wider text-sm">Tầm nhìn</span>
                  </div>
                  <div className="text-3xl font-bold text-white">
                    {(weatherData.visibility / 1000).toFixed(1)} <span className="text-lg font-normal text-slate-400">km</span>
                  </div>
                </div>

                {/* Pressure */}
                <div className="bg-black/30 backdrop-blur-xl border border-white/10 rounded-[2rem] p-6 flex flex-col justify-center shadow-lg hover:bg-black/40 transition-colors">
                  <div className="flex items-center gap-3 mb-4 text-slate-300">
                    <Gauge className="w-6 h-6" />
                    <span className="font-semibold uppercase tracking-wider text-sm">Áp suất</span>
                  </div>
                  <div className="text-3xl font-bold text-white">
                    {weatherData.main.pressure} <span className="text-lg font-normal text-slate-400">hPa</span>
                  </div>
                </div>
              </div>

            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
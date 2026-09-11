const searchForm = document.getElementById('search-form');
const cityInput = document.getElementById('city-input');
const statusText = document.getElementById('status-text');
const weatherCard = document.getElementById('weather-card');
const weatherCity = document.getElementById('weather-city');
const temperatureElement = document.getElementById('temperature');
const weatherIcon = document.getElementById('weather-icon');
const weatherCondition = document.getElementById('weather-condition');
const feelsLikeElement = document.getElementById('feels-like');
const humidityElement = document.getElementById('humidity');
const windSpeedElement = document.getElementById('wind-speed');

const weatherCodes = {
  0: { label: 'Clear sky', icon: '☀️' },
  1: { label: 'Mostly clear', icon: '🌤️' },
  2: { label: 'Partly cloudy', icon: '⛅' },
  3: { label: 'Overcast', icon: '☁️' },
  45: { label: 'Foggy', icon: '🌫️' },
  48: { label: 'Depositing rime fog', icon: '🌫️' },
  51: { label: 'Light drizzle', icon: '🌦️' },
  53: { label: 'Drizzle', icon: '🌦️' },
  55: { label: 'Heavy drizzle', icon: '🌧️' },
  56: { label: 'Freezing drizzle', icon: '🌧️' },
  57: { label: 'Heavy freezing drizzle', icon: '🌧️' },
  61: { label: 'Light rain', icon: '🌦️' },
  63: { label: 'Rain', icon: '🌧️' },
  65: { label: 'Heavy rain', icon: '🌧️' },
  66: { label: 'Freezing rain', icon: '🌧️' },
  67: { label: 'Heavy freezing rain', icon: '🌧️' },
  71: { label: 'Light snow', icon: '🌨️' },
  73: { label: 'Snow', icon: '❄️' },
  75: { label: 'Heavy snow', icon: '❄️' },
  77: { label: 'Snow grains', icon: '❄️' },
  80: { label: 'Rain showers', icon: '🌦️' },
  81: { label: 'Heavy showers', icon: '🌧️' },
  82: { label: 'Violent showers', icon: '⛈️' },
  85: { label: 'Snow showers', icon: '🌨️' },
  86: { label: 'Heavy snow showers', icon: '🌨️' },
  95: { label: 'Thunderstorm', icon: '⛈️' },
  96: { label: 'Thunderstorm with hail', icon: '⛈️' },
  99: { label: 'Severe thunderstorm', icon: '⛈️' }
};

function setStatus(message, type = '') {
  statusText.textContent = message;
  statusText.className = `status-text ${type}`.trim();
}

function renderWeather(data) {
  const codeInfo = weatherCodes[data.weatherCode] || { label: 'Weather conditions', icon: '🌤️' };

  weatherCity.textContent = `${data.city}, ${data.country}`;
  temperatureElement.textContent = `${data.temperature}`;
  weatherIcon.textContent = codeInfo.icon;
  weatherCondition.textContent = codeInfo.label;
  feelsLikeElement.textContent = `${data.feelsLike}°C`;
  humidityElement.textContent = `${data.humidity}%`;
  windSpeedElement.textContent = `${data.windSpeed} km/h`;

  weatherCard.classList.remove('hidden');
}

async function loadWeather(city) {
  const trimmedCity = city.trim();

  if (!trimmedCity) {
    throw new Error('Please enter a city name.');
  }

  const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(trimmedCity)}&count=1&language=en&format=json`;
  const geoResponse = await fetch(geoUrl);

  if (!geoResponse.ok) {
    throw new Error('Unable to reach the weather service right now. Please try again later.');
  }

  const geoData = await geoResponse.json();
  const location = geoData.results?.[0];

  if (!location) {
    throw new Error(`No city named "${trimmedCity}" was found. Please try another name.`);
  }

  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`;
  const weatherResponse = await fetch(weatherUrl);

  if (!weatherResponse.ok) {
    throw new Error('Weather data is unavailable for this city. Please try again shortly.');
  }

  const weatherData = await weatherResponse.json();
  const current = weatherData.current;

  if (!current) {
    throw new Error('Weather report is missing for this location.');
  }

  renderWeather({
    city: location.name,
    country: location.country || location.admin1 || 'Unknown region',
    temperature: Math.round(current.temperature_2m),
    feelsLike: Math.round(current.apparent_temperature),
    humidity: current.relative_humidity_2m,
    windSpeed: Math.round(current.wind_speed_10m),
    weatherCode: current.weather_code
  });

  setStatus(`Showing current weather for ${location.name}.`, 'success');
}

searchForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const city = cityInput.value;

  try {
    setStatus('Loading weather...', '');
    await loadWeather(city);
  } catch (error) {
    weatherCard.classList.add('hidden');
    setStatus(error.message, 'error');
  }
});

cityInput.value = 'London';
loadWeather('London').catch((error) => {
  setStatus(error.message, 'error');
});

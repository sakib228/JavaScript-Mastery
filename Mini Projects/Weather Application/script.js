// Paste your own OpenWeatherMap API key here (see README.md)
const API_KEY = 'cdb9a1a9ae79e6a7de77490d9bd7fdc9';
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

const searchForm = document.querySelector('#searchForm');
const cityInput = document.querySelector('#cityInput');
const searchButton = document.querySelector('#searchButton');
const message = document.querySelector('#message');
const result = document.querySelector('#result');

// ===== Messages and loading =====
function showMessage(text, isError = false) {
  message.textContent = text;
  message.classList.toggle('error', isError);
}

function setLoading(isLoading) {
  searchButton.disabled = isLoading;
  searchButton.textContent = isLoading ? 'Searching...' : 'Search';
  if (isLoading) showMessage('Loading weather...');
}

// ===== API =====
// Turn an HTTP status code into a friendly message
function getApiErrorMessage(status) {
  if (status === 404) return 'City not found. Please check the spelling.';
  if (status === 401)
    return 'API key problem. Check your key (a new key may need some time to activate).';
  if (status === 429)
    return 'Too many requests. Please wait a minute and try again.';
  return 'The weather service is not working right now. Please try again later.';
}

async function fetchWeather(city) {
  // URLSearchParams safely handles spaces and symbols in the city name
  const params = new URLSearchParams({
    q: city,
    appid: API_KEY,
    units: 'metric',
  });

  // Give up if there is no answer after 10 seconds
  const response = await fetch(`${API_URL}?${params}`, {
    signal: AbortSignal.timeout(10000),
  });

  // fetch() does not throw for 404 or 401, so we check it ourselves
  if (!response.ok) {
    throw new Error(getApiErrorMessage(response.status));
  }

  return response.json();
}

// ===== Display =====
// "BD" becomes "Bangladesh"
function getCountryName(code) {
  if (!code) return '';
  return new Intl.DisplayNames(['en'], { type: 'region' }).of(code);
}

function displayWeather(data) {
  const weather = data.weather[0];
  const country = getCountryName(data.sys.country);
  const icon = document.querySelector('#weatherIcon');

  document.querySelector('#cityName').textContent = country
    ? `${data.name}, ${country}`
    : data.name;
  document.querySelector('#temperature').textContent =
    `${Math.round(data.main.temp)}°C`;
  document.querySelector('#condition').textContent = weather.main;
  document.querySelector('#description').textContent = weather.description;
  document.querySelector('#feelsLike').textContent =
    `${Math.round(data.main.feels_like)}°C`;
  document.querySelector('#humidity').textContent = `${data.main.humidity}%`;
  document.querySelector('#windSpeed').textContent = `${data.wind.speed} m/s`;

  icon.src = `https://openweathermap.org/img/wn/${weather.icon}@2x.png`;
  icon.alt = weather.description;

  result.hidden = false;
}

// ===== Search =====
async function handleSearch(event) {
  event.preventDefault(); // no page reload
  if (searchButton.disabled) return; // a search is already running

  const city = cityInput.value.trim();
  result.hidden = true; // do not leave old weather on screen

  if (city === '') {
    showMessage('Please enter a city name.', true);
    cityInput.focus();
    return;
  }

  if (API_KEY === 'YOUR_API_KEY') {
    showMessage('Add your API key in script.js first (see README.md).', true);
    return;
  }

  setLoading(true);

  try {
    const data = await fetchWeather(city);
    displayWeather(data);
    showMessage('');
  } catch (error) {
    // fetch() throws TypeError when the network fails
    if (error.name === 'TypeError') {
      showMessage(
        'Network error. Please check your internet connection.',
        true
      );
    } else if (error.name === 'TimeoutError') {
      showMessage('The request took too long. Please try again.', true);
    } else {
      showMessage(error.message, true);
    }
  } finally {
    setLoading(false); // runs after success and after errors
  }
}

searchForm.addEventListener('submit', handleSearch);

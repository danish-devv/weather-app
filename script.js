const API_KEY = "c9b7c4df0a0826a75b08a33b573a40c7";

function searchWeather() {
  const city = document.getElementById("cityInput").value.trim();

  showError("");
  hideResult();
  hideLoading();

  if (city === "") {
    showError("Please enter a city name.");
    return;
  }

  showLoading();

  const weatherURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

  fetch(weatherURL)
    .then((res) => {
      if (!res.ok) throw new Error("City not found. Try another name.");
      return res.json();
    })
    .then((data) => {
      hideLoading();
      displayWeather(data);
    })
    .catch((err) => {
      hideLoading();
      showError(err.message);
    });
}

function displayWeather(data) {
  document.getElementById("cityName").textContent = data.name;
  document.getElementById("countryName").textContent = data.sys.country;
  document.getElementById("temperature").textContent =
    Math.round(data.main.temp) + "°C";
  document.getElementById("feelsLike").textContent =
    "Feels like " + Math.round(data.main.feels_like) + "°C";
  document.getElementById("description").textContent =
    data.weather[0].description;
  document.getElementById("humidity").textContent = data.main.humidity + "%";
  document.getElementById("wind").textContent = data.wind.speed + " m/s";
  document.getElementById("pressure").textContent = data.main.pressure + " hPa";
  document.getElementById("clouds").textContent = data.clouds.all + "%";
  document.getElementById("visibility").textContent =
    (data.visibility / 1000).toFixed(1) + " km";

  document.getElementById("sunrise").textContent = unixToTime(data.sys.sunrise);
  document.getElementById("sunset").textContent = unixToTime(data.sys.sunset);

  document.getElementById("uvi").textContent = "N/A (paid only)";

  const iconCode = data.weather[0].icon;
  document.getElementById("weatherIcon").src =
    `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

  document.getElementById("weatherResult").classList.remove("hidden");
}

function unixToTime(unix) {
  const date = new Date(unix * 1000);
  const h = date.getHours().toString().padStart(2, "0");
  const m = date.getMinutes().toString().padStart(2, "0");
  return h + ":" + m;
}

function showError(msg) {
  document.getElementById("errorMsg").textContent = msg;
}
function showLoading() {
  document.getElementById("loadingMsg").classList.remove("hidden");
}
function hideLoading() {
  document.getElementById("loadingMsg").classList.add("hidden");
}
function hideResult() {
  document.getElementById("weatherResult").classList.add("hidden");
}

document.getElementById("cityInput").addEventListener("keypress", function (e) {
  if (e.key === "Enter") searchWeather();
});

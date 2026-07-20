// {
// weather: [
//     {
//       main: "Clouds",
//       description: "broken clouds",
//       icon: "04d"
//     }
//   ]

//   "name": "Peshawar",
//   "main": {
//     "temp": 35,
//     "humidity": 55,
//     "feels_like": 37
//   },
//   "wind": {
//     "speed": 3.5
//   }
// }

const input = document.getElementById("cityInput");
const search = document.querySelector(".searchIcon");
const temperature = document.querySelector(".temperature");
const humidity = document.querySelector(".humidity");
const wind = document.querySelector(".wind");
const feelsLike = document.querySelector(".feels-like");
const weatherCondition = document.querySelector(".weather-condition");
const cityName = document.querySelector(".city");
const weatherIcon = document.getElementById("weather-icon");
const date = document.querySelector(".date");
const err = document.getElementById("error");

async function getWeather() {
    err.style.display = "none";

    const city = input.value.trim();

    if (city === "") {
        err.style.display = 'block';
        err.textContent = "Please enter a city name.";
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=4768da4c0922a1b35d6408a9fecf8908&units=metric`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        temperature.textContent = data.main.temp.toFixed(1) + '°C';

        const windKmH = data.wind.speed * 3.6;
        wind.textContent = 'Wind: ' + windKmH.toFixed(1) + ' km/h';

        humidity.textContent = 'Humidity: ' + data.main.humidity + '%';

        feelsLike.textContent = 'Feels like: ' + data.main.feels_like + '°C';

        weatherCondition.textContent = data.weather[0].description;

        cityName.textContent = data.name;

        const icon = data.weather[0].icon;

        weatherIcon.src = `https://openweathermap.org/img/wn/${icon}@4x.png`;

        const today = new Date();

        date.textContent = today.toLocaleDateString("en-GB", {
            weekday: "short",
            day: "numeric",
            month: "long",
            year: "numeric"
        });
    }

    catch (error) {
        err.style.display = 'block';
        err.textContent = error.message;
    }
    finally{
        
    }
    
    input.value = "";
}

search.addEventListener("click", getWeather);

input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { getWeather() };
})
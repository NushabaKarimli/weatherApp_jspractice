const input = document.getElementById("cityInput");

const weatherBox = document.getElementById("weatherBox");

async function getWeather() {

  const city = input.value;

  const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=13f06f847b6dabf359e72fb764fc331a&units=metric`;

  const response = await fetch(url);

  const data = await response.json();

  console.log(data);

  if (data.cod == 401) {

    weatherBox.textContent="invalid"

    return;
  }

  if (data.cod == "404") {

    weatherBox.innerHTML = `
      <p>City not found</p>
    `;

    return;
  }

  weatherBox.innerHTML = `
  
    <h2>${data.name}</h2>

    <p>Temp: ${data.main.temp} °C</p>

    <p>Weather: ${data.weather[0].main}</p>

  `;

}
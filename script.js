const API_KEY = "YOUR_API_KEY";

async function getWeather(){

    const city =
    document.getElementById("city").value;

    const weatherDiv =
    document.getElementById("weather");

    if(city === ""){
        alert("Enter a city name");
        return;
    }

    try{

        const response =
        await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );

        const data =
        await response.json();

        if(data.cod !== 200){

            weatherDiv.innerHTML =
            "<h2>City Not Found</h2>";

            return;
        }

        weatherDiv.innerHTML = `
            <h2>${data.name}</h2>

            <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">

            <h3>${data.main.temp}°C</h3>

            <p>${data.weather[0].description}</p>

            <p>Humidity: ${data.main.humidity}%</p>

            <p>Wind Speed: ${data.wind.speed} m/s</p>
        `;

    }
    catch(error){

        weatherDiv.innerHTML =
        "<h2>Error Fetching Weather</h2>";

        console.log(error);
    }
}

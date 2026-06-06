async function getWeather() {

    const city =
    document.getElementById("city").value.trim();

    const weatherDiv =
    document.getElementById("weather");

    if(city === "") {
        alert("Please enter a city name");
        return;
    }

    weatherDiv.innerHTML = "<h2>Loading...</h2>";

    try {

        const response =
        await fetch(`https://wttr.in/${city}?format=j1`);

        const data =
        await response.json();

        const current =
        data.current_condition[0];

        weatherDiv.innerHTML = `
            <h2>📍 ${city}</h2>

            <h3>🌡️ ${current.temp_C}°C</h3>

            <p>
                ☁️ ${current.weatherDesc[0].value}
            </p>

            <p>
                💧 Humidity:
                ${current.humidity}%
            </p>

            <p>
                🌬️ Wind Speed:
                ${current.windspeedKmph} km/h
            </p>

            <p>
                Feels Like:
                ${current.FeelsLikeC}°C
            </p>
        `;

    } catch(error) {

        weatherDiv.innerHTML =
        "<h2>❌ Unable to fetch weather data</h2>";

        console.log(error);
    }
}

document
.getElementById("city")
.addEventListener("keypress", function(event){

    if(event.key === "Enter"){
        getWeather();
    }

});

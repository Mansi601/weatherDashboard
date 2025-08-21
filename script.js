const apiKey = "6f7453a10215a8857a80858134a14d27";
const apiURL = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const geoURL = "http://api.openweathermap.org/geo/1.0/direct?q="
const geoKey = "&limit=5&appid=6f7453a10215a8857a80858134a14d27";
const forecastURL = "https://api.openweathermap.org/data/2.5/forecast?q="


const searchBox = document.querySelector(".search-box input");
const searchBtn = document.querySelector(".search-box button");
const weatherIcon = document.querySelector(".weather-icon img")

async function checkWeather(city) {

    const response = await fetch(apiURL+city+`&appid=${apiKey}`);
    const geoResponse = await fetch(geoURL+city+`&limit=5&appid=6f7453a10215a8857a80858134a14d27`);
    const forecastResponse = await fetch(`${forecastURL}${city}&appid=6f7453a10215a8857a80858134a14d27&units=metric`)
    
    if(response.status == 404){
        alert("City not found! Please check the name.");
        return;
    }

    else{

        const data = await response.json();
        const geoData = await geoResponse.json();
        const forecastData = await forecastResponse.json();

        console.log(data);
        console.log(geoData);
        console.log(forecastData);

        document.querySelector(".temp").innerHTML = Math.round(data.main.temp) +"°c";
        document.querySelector(".city").innerHTML = data.name+", ";
        document.querySelector(".condition").innerHTML = data.weather[0].main;
        document.querySelector(".country").innerHTML = geoData[0].country;
        document.querySelector("#humidity").innerHTML =data.main.humidity;
        document.querySelector("#wind-speed").innerHTML =data.wind.speed;
        document.querySelector("#pressure").innerHTML =data.main.pressure;
        document.querySelector("#cloud").innerHTML = data.clouds.all;
        document.querySelector("#visibility").innerHTML =(data.visibility/1000).toFixed(1);

        //sunrise and sunset times
        const sunrise = new Date(data.sys.sunrise * 1000);
        const sunset = new Date(data.sys.sunset * 1000);

        document.querySelector(".rise-time p").innerText =
            "0"+sunrise.getHours() + ":" + String(sunrise.getMinutes()).padStart(2, '0');
        document.querySelector(".set-time p").innerText =
            sunset.getHours() + ":" + String(sunset.getMinutes()).padStart(2, '0');
        
        // FORECAST 
        const dailyMap = {};
        forecastData.list.forEach(entry => {
            const date = entry.dt_txt.split(" ")[0];
            if (!dailyMap[date]) {
                dailyMap[date] = [];
            }
            dailyMap[date].push(entry);
        });

        const forecastDays = [];

        // Get today's date
        const today = new Date();
        const weekdayName = today.toLocaleDateString(undefined, { weekday: 'long' });

        let minTemp = data.main.temp_min;
        let maxTemp = data.main.temp_max;

        if (minTemp === undefined) {
            minTemp = data.main.temp;
        }
        if (maxTemp === undefined) {
            maxTemp = data.main.temp;
        }

        forecastDays.push({
            date: weekdayName,
            temp_min: minTemp,
            temp_max: maxTemp,
            condition: data.weather[0].main,
            icon: data.weather[0].icon
        });

        Object.keys(dailyMap).slice(1, 6).forEach(date => {
        const entries = dailyMap[date];
        const temps = entries.map(e => e.main.temp);
        const condition = entries[0].weather[0];

        forecastDays.push({
            date: new Date(date).toLocaleDateString(undefined, { weekday: 'long' }),
            temp_min: Math.min(...temps),
            temp_max: Math.max(...temps),
            condition: condition.main,
            icon: condition.icon
            });
        });

        const forecastCards = document.querySelectorAll(".forecast-card");

    forecastDays.forEach((day, index) => {
    if (index >= forecastCards.length) return; // safeguard
    
        const card = forecastCards[index];
        card.querySelector(".forecast-day").textContent = day.date;
        card.querySelector(".forecast-icon img").src = `https://openweathermap.org/img/wn/${day.icon}.png`;
        card.querySelector(".forecast-msg").textContent = day.condition;
        card.querySelector(".max-temp").textContent = `${Math.round(day.temp_max)}°c`;
        card.querySelector(".min-temp").textContent = `${Math.round(day.temp_min)}°c`;
});



        if(data.weather[0].main == "Clouds"){
        weatherIcon.src = "clouds.png";
    }

    else if(data.weather[0].main == "Clear"){
        weatherIcon.src = "clear.png";
    }

    else if(data.weather[0].main == "Rain"){
        weatherIcon.src = "rain.png";
    }

    else if(data.weather[0].main == "Drizzle"){
        weatherIcon.src = "drizzle.png";
    }

    else if(data.weather[0].main == "Mist"){
        weatherIcon.src = "mist.png";
    }

    else if(data.weather[0].main == "Snow"){
        weatherIcon.src = "snow.png";
    }


    }
}

checkWeather("Jaipur");

searchBtn.addEventListener("click" ,()=>{
    checkWeather(searchBox.value);
})
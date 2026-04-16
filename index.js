const cityInput = document.querySelector('#cityInput')
const srcBtn = document.querySelector('#searchBtn')
const weatherCard = document.querySelector('.weather-card')
const currentWeather = document.querySelector('.current-weather')

srcBtn.addEventListener('click', (event) => {
    event.preventDefault()
    const cityName = cityInput.value
    getCityStatus(cityName)
})

async function getCityStatus(cityName) {
    const apiKey = import.meta.env.OPENWEATHER_API_KEY
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURI(cityName)}&appid=${apiKey}&units=metric&lang=pt_br`
    const response = await fetch(url)
    const results = await response.json()
    if(results.cod == 200) {
        weatherCard.innerHTML = ""
        const currentCity = document.createElement('div')
        currentCity.classList.add('city-name')
        currentCity.textContent = `${results.name}, ${results.sys.country}`

        const currentIcon = document.createElement('div')
        currentIcon.classList.add('weather-icon')
        currentIcon.innerHTML = `<img src= "https://openweathermap.org/img/wn/${results.weather[0].icon}@2x.png" alt="${results.weather[0].description}">`

        const currentTemp = document.createElement('div')
        currentTemp.classList.add('temperature')
        currentTemp.textContent = `${Math.round(results.main.temp)}°C`

        const feelsLike = document.createElement('div')
        feelsLike.classList.add('feels-like')
        feelsLike.innerHTML = `<i class="fas fa-thermometer-half"></i> Sensação térmica: ${Math.round(results.main.feels_like)}°C`

        const currentDesc = document.createElement('div')
        currentDesc.classList.add('description')
        currentDesc.textContent = `${results.weather[0].description}`

        const details = document.createElement('div')
        details.classList.add('details')

        const humidity = document.createElement('span')
        humidity.innerHTML = `<i class="fas fa-tint"></i> ${results.main.humidity}%`
        
        const windSpeed = document.createElement('span')
        windSpeed.innerHTML = `<i class="fas fa-wind"></i> ${Math.round(results.wind.speed * 3.6)} km/h`

        details.append(humidity)
        details.append(windSpeed)
        weatherCard.append(currentCity)
        weatherCard.append(currentIcon)
        weatherCard.append(currentTemp)
        weatherCard.append(feelsLike)
        weatherCard.append(currentDesc)
        weatherCard.append(details)
        currentWeather.style.display = 'flex'
    }
    else {
        currentWeather.style.display = 'none'
        alert('Cidade não encontrada')
    }
}
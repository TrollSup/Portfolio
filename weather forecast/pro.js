function getWeather() {
    const city = document.getElementById("city").value;
    if (!city) {
        alert("Введите город чувак");
        return; 
    }
    const apiKey = "5dff96b7941133083beb4dfdfe4e69a2";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=ru`;
fetch(url)
    .then(response => response.json())
    .then(data => {
        const temperature = data.main.temp;
        const description = data.weather[0].description;
        const icon = data.weather[0].icon;
        document.getElementById("weatherResult").innerHTML = `
            <h2>Погода в ${city}</h2>
            <p>Температура: ${temperature}°C</p>
            <p>Описание: ${description}</p>
            <img src="https://openweathermap.org/img/wn/${icon}.png" alt="${description}">
        `;
    })
    .catch(error => {
        alert("Ошибка при получении данных о погоде. Пожалуйста, попробуйте снова.");
    })
}

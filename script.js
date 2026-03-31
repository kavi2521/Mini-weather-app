function getWeather() {
    let city = document.getElementById("city").value;
    let apiKey = "YOUR_API_KEY";

    let url = `https://api.openweathermap.org/data/2.5/weather?q=Delhi&appid=YOUR_API_KEY&units=metric`;

    fetch(url)
    .then(response => response.json())
    .then(data => {
        console.log(data);
        if (data.cod === 200) {
            document.getElementById("result").innerHTML =
                "City: " + data.name + "<br>" +
                "Temperature: " + data.main.temp + "°C<br>" +
                "Weather: " + data.weather[0].description;
        } else {
            document.getElementById("result").innerHTML = "City not found!";
        }
    })
    .catch(error => {
        document.getElementById("result").innerHTML = "Error fetching data!";
    });
}
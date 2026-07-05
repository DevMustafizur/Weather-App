// const apiKey = "";
const searchBtn = document.querySelector(".searchBtn")
const input = document.querySelector(".searchInput")



searchBtn.addEventListener("click", () => {
    var city = input.value;
    input.value = ""
    var result = getWeatherResult(city)
    console.log(result)
})

async function getWeatherResult(city) {
    const apiKey = "ad90746575b7e7793a10a722e3cbb6eb";
    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;
    
    fetch(url)
        .then(res => res.json())
        .then(data => {
            console.log(data)
            return data;
        });
}
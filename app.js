//https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}

let key="2be2167a84f1b67e22f65dd0c8ce909f"

//https://api.openweathermap.org/data/2.5/weather?q=chennai&appid=2be2167a84f1b67e22f65dd0c8ce909f

let getData=async(cityName)=>{
    try{
    let fetchData=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=2be2167a84f1b67e22f65dd0c8ce909f&units=metric`)
    console.log(fetchData)
    let data=await fetchData.json()
    console.log(data)
    document.getElementById("city").innerText=data.name
    document.getElementById("temp").innerText=data.main.temp
    document.getElementById("humi").innerHTML=`<h4>Humidity : ${data.main.feels_like}</h4>`
    document.getElementById("minitemp").innerHTML=`<h4>Minimum temp : ${data.main.temp_min}</h4>`
    document.getElementById("maxtemp").innerHTML=`<h4>Minimum temp : ${data.main.temp_max}</h4>`
    document.getElementById("wind").innerHTML=`<h4>Wind speed: ${data.wind.speed}</h4>`
    }catch(err){
        document.querySelector(".output").innerHTML="<h1>City not found</h1>"
    }
}

let form=document.querySelector("form")
form.addEventListener("submit",(e)=>{
    e.preventDefault()
     let inp=document.querySelector("input").value;
    getData(inp)
})



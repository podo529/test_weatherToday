const refreshBtn = document.querySelector('header button');
const country = document.querySelector('.country em');
const temperature = document.querySelector('.temperature em');
const weather = document.querySelector('.icon span em');
const icon = document.querySelector('.icon img');
const bg = document.querySelector('.bg_img img');

refreshBtn.addEventListener('click',()=>{
    const random = Math.floor(Math.random()*3);
    country.innerHTML = weatherData[random].city;
    temperature.innerHTML = weatherData[random].temp;
    weather.innerHTML = weatherData[random].desc;
    icon.src = weatherIcon[random].src;
    bg.src = weatherBg[random].src;
})
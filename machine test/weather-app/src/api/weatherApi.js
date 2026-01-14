import axios from 'axios'

const API_KEY = 'ad53f3197c68e9836d3c004920e38071'
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather'

export const getWeather = (city, unit) => {
    return axios.get(
        `${BASE_URL}?q=${city}&units=${unit}&appid=${API_KEY}`
    )
}
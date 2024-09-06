const fetch = require('node-fetch2');
const moment = require('moment');
const { transformWeatherData, formatWeatherInfo } = require('../utils/helpers');
const { URL, TEXT } = require('../utils/constants');


/**
 * Fetches the geographical coordinates for a given city name.
 * 
 * @param {string} cityName - Name of the city.
 * @returns {Promise<{latitude: number, longitude: number}>} - Latitude and longitude of the city.
 */
const getLocation = async (cityName) => {
    const mapboxToken = process.env.MAPBOX_TOKEN;
    const response = await fetch(`${URL.MAPBOX}${encodeURIComponent(cityName)}.json?access_token=${mapboxToken}`);
    const data = await response.json();

    if (data.features.length === 0) {
        throw new Error(TEXT.ERROR_MESSAGE);
    }
    const [longitude, latitude] = data.features[0].center;
    return { latitude, longitude };
};


/**
 * Fetches weather data for a given latitude and longitude.
 * 
 * @param {number} latitude - Latitude of the location.
 * @param {number} longitude - Longitude of the location.
 * @param {string} cityName - Name of the city (for inclusion in the weather info).
 * @returns {Promise<object>} - Formatted weather information.
 */
const getWeather = async (latitude, longitude, cityName) => {
    const visualcrossing = process.env.VISUAL_CROSSING;
    const response = await fetch(`${URL.VISUAL_CROSSING}${latitude},${longitude}/${moment().format('YYYY-MM-DD')}/${moment().add(1, 'day').format('YYYY-MM-DD')}?key=${visualcrossing} `);

    const data = await response.json();
    const transformedWeather = transformWeatherData(data);
    const weatherInfo = formatWeatherInfo(transformedWeather, cityName)

    return weatherInfo;
};


module.exports = { getWeather, getLocation };
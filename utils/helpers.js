const transformWeatherData = (data) => {    
    return {
        resolvedAddress: data?.resolvedAddress,
        timezone: data?.timezone,
        description: data?.description,
        days: data?.days?.map(day => {
            const tempMaxC = ((day?.tempmax - 32) * 5 / 9).toFixed(1);
            const tempMinC = ((day?.tempmin - 32) * 5 / 9).toFixed(1);
            const tempC = ((day?.temp - 32) * 5 / 9).toFixed(1);
            const feelsLikeMaxC = ((day?.feelslikemax - 32) * 5 / 9).toFixed(1);
            const feelsLikeMinC = ((day?.feelslikemin - 32) * 5 / 9).toFixed(1);
            const feelsLikeC = ((day?.feelslike - 32) * 5 / 9).toFixed(1);

            return {
                datetime: day?.datetime,
                conditions: day?.conditions,
                description: day?.description,
                tempmaxF: day?.tempmax,
                tempminF: day?.tempmin,
                tempF: day?.temp,
                feelslikemaxF: day?.feelslikemax,
                feelslikeminF: day?.feelslikemin,
                feelslikeF: day?.feelslike,
                tempMaxC,
                tempMinC,
                tempC,
                feelsLikeMaxC,
                feelsLikeMinC,
                feelsLikeC
            };
        })
    };
};


const formatWeatherInfo = (weatherInfo, cityName) => {
    const { resolvedAddress, timezone, description, days } = weatherInfo;

    let result = `Weather Information:\n`;
    result += `Address: ${cityName} / ${resolvedAddress}\n`;
    result += `Timezone: ${timezone}\n`;
    result += `Overall Description: ${description}\n\n`;
    result += `Forecast:\n`;
    days.forEach(day => {
        result += `Date: ${day?.datetime}\n`;
        result += `Conditions: ${day?.conditions}\n`;
        result += `Description: ${day?.description}\n`;
        result += `Max Temperature: ${day?.tempmaxF }°F (${day?.tempMaxC}°C)\n`;
        result += `Min Temperature: ${day?.tempminF}°F (${day?.tempMinC}°C)\n`;
        result += `Average Temperature: ${day?.tempF}°F (${day?.tempC}°C)\n`;
        result += `Feels Like Max: ${day?.feelslikemaxF}°F (${day?.feelsLikeMaxC}°C)\n`;
        result += `Feels Like Min: ${day?.feelslikeminF}°F (${day?.feelsLikeMinC}°C)\n`;
        result += `Feels Like Average: ${day?.feelslikeF}°F (${day?.feelsLikeC}°C)\n\n`;
    });

    return result.trim();
};


module.exports = { transformWeatherData, formatWeatherInfo };
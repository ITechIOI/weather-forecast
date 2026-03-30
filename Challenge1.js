var todaysWeather = {
  temperature: {
    high: 55,
    low: 32,
  },
  conditions: "sunny",
  astronomy: {
    sunrise: "7:43 AM",
    sunset: "5:09 PM",
  },
};

// 1. Log today's high temperature to the console.
console.log(
  "1. The today's high temperature is: ",
  todaysWeather.temperature.high,
);

// 2. Log today's low temperature to the console.
console.log(
  "2. The today's low temperature is: ",
  todaysWeather.temperature.low,
);

// 3. Log today's conditions to the console.
console.log("3. The today's condition is: ", todaysWeather.conditions);

// 4. Log today's sunrise time to the console.
console.log(
  "4. The today's sunrise time is: ",
  todaysWeather.astronomy.sunrise,
);

// 5. Use string template literals to create a more detailed description of today's weather.
const notification = `5. It's currently ${todaysWeather.conditions} with high temperature is ${todaysWeather.temperature.high} degrees and low temperature is ${todaysWeather.temperature.low}. The sun rose this morning at ${todaysWeather.astronomy.sunrise} and will set at ${todaysWeather.astronomy.sunset}.`;
console.log(notification);

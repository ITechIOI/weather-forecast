let weatherForecast = [
  {
    day: "Today",
    temperature: {
      high: 55,
      low: 32,
    },
    conditions: "sunny",
    astronomy: {
      sunrise: "7:43 AM",
      sunset: "5:09 PM",
    },
  },
  {
    day: "Saturday",
    temperature: {
      high: 50,
      low: 29,
    },
    conditions: "cloudy",
    astronomy: {
      sunrise: "7:44 AM",
      sunset: "5:08 PM",
    },
  },
  {
    day: "Sunday",
    temperature: {
      high: 47,
      low: 35,
    },
    conditions: "chance of rain",
    astronomy: {
      sunrise: "7:45 AM",
      sunset: "5:07 PM",
    },
  },
];

// 1. Log today's weather conditions to the console.
let currentWeather = weatherForecast.find((weather) => weather.day === "Today");

console.log("1. The today's weather conditions is:", currentWeather.conditions);

// 2. Log Saturday's high temperature to the console.
let saturdayWeather = weatherForecast.find(
  (weather) => weather.day === "Saturday",
);

console.log(
  "2. The Saturday's weather conditions is:",
  saturdayWeather.temperature.high,
);

// 3. Log Saturday's sunrise time to the console.
console.log(
  "3. The Saturday's sunrise time is:",
  saturdayWeather.astronomy.sunrise,
);

// 4. Log Sunday's conditions to the console.
let sundayWeather = weatherForecast.find((weather) => weather.day === "Sunday");

console.log("4. The Sunday's weather conditions is:", sundayWeather.conditions);

// 5. Log Sunday's sunset time to the console.
console.log("5. The Sunday's sunset time is:", sundayWeather.astronomy.sunset);

// 6. Use string template literals to build few sentences about the weather forecast for Sunday.
// (Example: "The high on Sunday will be 47 and the low will be 35. We're predicting a chance
// of rain. The sun will rise at 7:45 AM and set at 5:07 PM.")
const notification = `6. The high on Sunday will be ${sundayWeather.temperature.high} and the low will be ${sundayWeather.temperature.low}. We're predicting a ${sundayWeather.conditions}. The sun will rise at ${sundayWeather.astronomy.sunrise} and set at ${sundayWeather.astronomy.sunset}.`;
console.log(notification);

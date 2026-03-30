const temperature = 30,
  conditions = "sunny";
const sunriseTime = "6:00 AM",
  sunsetTime = "8:00 PM";

// Log the weather information to the console
console.log("The current temperature is: ", temperature);
console.log("The current condition is: ", conditions);
console.log("The sunrise time is: ", sunriseTime);
console.log("The sunset time is: ", sunsetTime);

// Use string template literals to combine these variables into a sentence about the weather
const notification = `It's currently ${conditions} and ${temperature} degrees. The sun rose this morning at ${sunriseTime} and will set at ${sunsetTime}.`;
console.log(notification);

const highTemperatures = [55, 57, 53, 47, 56, 50];
const lowTemperatures = [33, 30, 29, 35, 31, 32];

// 1. Print the highest temperature to the console.
let highestTemperature = highTemperatures[0];

highTemperatures.forEach((temperature) => {
  if (highestTemperature < temperature) {
    highestTemperature = temperature;
  }
});

console.log("1. The highest temperature is: ", highestTemperature);

// 2. Print the lowest temperature to the console.
let lowestTemperature = lowTemperatures[0];

lowTemperatures.forEach((temperature) => {
  if (lowestTemperature > temperature) {
    lowestTemperature = temperature;
  }
});

console.log("2. The lowest temperature is: ", lowestTemperature);

// 3. What is the average high temperature from the data set?
let sumHighTemperature = 0;

highTemperatures.forEach((temperature) => {
  sumHighTemperature += temperature;
});

console.log(
  "3. The average temperature of this high temperature is: ",
  sumHighTemperature / highTemperatures.length,
);

// 4. What is the average low temperature from the data set?
let sumLowTemperature = 0;

lowTemperatures.forEach((temperature) => {
  sumLowTemperature += temperature;
});

console.log(
  "4. The average temperature of this low temperature is: ",
  sumLowTemperature / lowTemperatures.length,
);

// 5. What is the median high temperature from the data set?
const highTemperatureLength = highTemperatures.length;

if (highTemperatureLength % 2 !== 0) {
  console.log(
    "5. The median high temperature from the data set is: ",
    highTemperatures[highTemperatureLength / 2],
  );
} else {
  const median =
    (highTemperatures[highTemperatureLength / 2] +
      highTemperatures[highTemperatureLength / 2 - 1]) /
    2;
  console.log("5. The median high temperature from the data set is: ", median);
}

// 6. What is the median low temperature from the data set?
const lowTemperatureLength = lowTemperatures.length;

if (lowTemperatureLength % 2 !== 0) {
  console.log(
    "6. The median low temperature from the data set is: ",
    lowTemperatures[lowTemperatureLength / 2],
  );
} else {
  const median =
    (lowTemperatures[lowTemperatureLength / 2] +
      lowTemperatures[lowTemperatureLength / 2 - 1]) /
    2;
  console.log("6. The median low temperature from the data set is: ", median);
}

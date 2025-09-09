// Speed Detector (Simple Version)
// This program checks your speed and gives demerit points if needed.
// Author: Marysah2
// License: MIT

const readline = require('readline-sync'); // Import package for user input
const speed = parseFloat(readline.question('Enter car speed (km/h): ')); // Get speed from user

if (speed < 70) {
  // If speed is less than 70, print Ok
  console.log('Ok');
} else {
  // Calculate demerit points: 1 point for every 5 km/h above 70
  const points = Math.floor((speed - 70) / 5);
  if (points > 12) {
    // If points are more than 12, license is suspended
    console.log('License suspended');
  } else {
    // Otherwise, print number of points
    console.log('Points: ' + points);
  }
}

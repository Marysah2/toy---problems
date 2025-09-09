// Speed Detector (Simple Version)
// This program checks your speed and gives demerit points if needed.

const readline = require('readline-sync');
const speed = parseFloat(readline.question('Enter car speed (km/h): '));

if (speed < 70) {
  console.log('Ok');
} else {
  // Calculate demerit points
  const points = Math.floor((speed - 70) / 5);
  if (points > 12) {
    console.log('License suspended');
  } else {
    console.log('Points: ' + points);
  }
}

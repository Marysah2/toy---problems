// Student Grade Generator (Simple Version)
// This program gives a grade based on student marks.

const readline = require('readline-sync');
const marks = parseFloat(readline.question('Enter student marks (0-100): '));

if (marks > 100 || marks < 0 || isNaN(marks)) {
  console.log('Invalid input! Please enter marks between 0 and 100.');
} else if (marks > 79) {
  console.log('Grade: A');
} else if (marks >= 60) {
  console.log('Grade: B');
} else if (marks >= 49) {
  console.log('Grade: C');
} else if (marks >= 40) {
  console.log('Grade: D');
} else {
  console.log('Grade: E');
}

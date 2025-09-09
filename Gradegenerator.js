// Student Grade Generator (Simple Version)
// This program gives a grade based on student marks.
// Author: Marysah2
// License: MIT

const readline = require('readline-sync'); // Import package for user input
const marks = parseFloat(readline.question('Enter student marks (0-100): ')); // Get marks from user

// Check if input is valid
if (marks > 100 || marks < 0 || isNaN(marks)) {
  console.log('Invalid input! Please enter marks between 0 and 100.');
} else if (marks > 79) {
  // If marks are greater than 79, grade is A
  console.log('Grade: A');
} else if (marks >= 60) {
  // If marks are between 60 and 79, grade is B
  console.log('Grade: B');
} else if (marks >= 49) {
  // If marks are between 49 and 59, grade is C
  console.log('Grade: C');
} else if (marks >= 40) {
  // If marks are between 40 and 49, grade is D
  console.log('Grade: D');
} else {
  // If marks are less than 40, grade is E
  console.log('Grade: E');
}

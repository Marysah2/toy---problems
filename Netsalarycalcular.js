// Net Salary Calculator (Simple Version)
// This program calculates your net salary in Kenya.
// Author: Marysah2
// License: MIT

// Function to calculate PAYE (tax) using simple if/else
function calculatePAYE(taxableIncome) {
  let tax = 0;
  if (taxableIncome <= 24000) {
    // 10% for income up to 24,000
    tax = taxableIncome * 0.1;
  } else if (taxableIncome <= 32333) {
    // 25% for income between 24,001 and 32,333
    tax = (24000 * 0.1) + ((taxableIncome - 24000) * 0.25);
  } else {
    // 30% for income above 32,333
    tax = (24000 * 0.1) + ((32333 - 24000) * 0.25) + ((taxableIncome - 32333) * 0.3);
  }
  return tax;
}

// Function to calculate NHIF using simple if/else
function calculateNHIF(grossSalary) {
  let nhif = 0;
  // NHIF rates based on salary brackets
  if (grossSalary <= 5999) nhif = 150;
  else if (grossSalary <= 7999) nhif = 300;
  else if (grossSalary <= 11999) nhif = 400;
  else if (grossSalary <= 14999) nhif = 500;
  else if (grossSalary <= 19999) nhif = 600;
  else if (grossSalary <= 24999) nhif = 750;
  else if (grossSalary <= 29999) nhif = 850;
  else if (grossSalary <= 34999) nhif = 900;
  else if (grossSalary <= 39999) nhif = 950;
  else if (grossSalary <= 44999) nhif = 1000;
  else if (grossSalary <= 49999) nhif = 1100;
  else if (grossSalary <= 59999) nhif = 1200;
  else if (grossSalary <= 69999) nhif = 1300;
  else if (grossSalary <= 79999) nhif = 1400;
  else if (grossSalary <= 89999) nhif = 1500;
  else if (grossSalary <= 99999) nhif = 1600;
  else nhif = 1700;
  return nhif;
}

// Function to calculate NSSF (6% of first 6,000 + 6% of next 12,000)
function calculateNSSF(grossSalary) {
  let tier1 = Math.min(grossSalary, 6000) * 0.06; // 6% of first 6,000
  let tier2 = 0;
  if (grossSalary > 6000) {
    tier2 = Math.min(grossSalary - 6000, 12000) * 0.06; // 6% of next 12,000
  }
  return tier1 + tier2;
}

// Get user input
const readline = require('readline-sync'); // Import package for user input
const basicSalary = parseFloat(readline.question('Enter basic salary: ')); // Get basic salary
const benefits = parseFloat(readline.question('Enter benefits: ')); // Get benefits

// Calculate gross salary
const grossSalary = basicSalary + benefits;

// Calculate deductions
const nssf = calculateNSSF(grossSalary); // NSSF deduction
const taxableIncome = grossSalary - nssf; // Taxable income after NSSF
const paye = calculatePAYE(taxableIncome); // PAYE tax
const nhif = calculateNHIF(grossSalary); // NHIF deduction

// Calculate net salary
const netSalary = grossSalary - paye - nhif - nssf;

// Show results
console.log('\n--- Salary Breakdown ---');
console.log('Gross Salary: KES ' + grossSalary.toFixed(2));
console.log('NSSF Deduction: KES ' + nssf.toFixed(2));
console.log('Taxable Income: KES ' + taxableIncome.toFixed(2));
console.log('PAYE (Tax): KES ' + paye.toFixed(2));
console.log('NHIF Deduction: KES ' + nhif.toFixed(2));
console.log('Net Salary: KES ' + netSalary.toFixed(2));

// ===============================
// STRING MANIPULATION FUNCTIONS
// ===============================

// 1. Reverse a String
function reverseString(str) {
  return str.split("").reverse().join("");
}

// 2. Count Characters
function countCharacters(str) {
  return str.length;
}

// 3. Capitalize Words
function capitalizeWords(sentence) {
  return sentence
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

// ===============================
// ARRAY FUNCTIONS
// ===============================

// 4. Find Maximum
function findMax(arr) {
  return Math.max(...arr);
}

// 5. Find Minimum
function findMin(arr) {
  return Math.min(...arr);
}

// 6. Sum of Array
function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}

// 7. Filter Array (example: filter even numbers)
function filterArray(arr, conditionFn) {
  return arr.filter(conditionFn);
}

// ===============================
// MATHEMATICAL FUNCTIONS
// ===============================

// 8. Factorial
function factorial(n) {
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}

// 9. Prime Number Check
function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

// 10. Fibonacci Sequence
function fibonacci(n) {
  const seq = [0, 1];
  for (let i = 2; i < n; i++) {
    seq.push(seq[i - 1] + seq[i - 2]);
  }
  return seq.slice(0, n);
}

// ===============================
// EXAMPLE USAGE (TESTING)
// ===============================
console.log("Reverse:", reverseString("hello"));          // "olleh"
console.log("Count:", countCharacters("hello"));          // 5
console.log("Capitalize:", capitalizeWords("hello world")); // "Hello World"

console.log("Max:", findMax([1, 5, 9, 3]));               // 9
console.log("Min:", findMin([1, 5, 9, 3]));               // 1
console.log("Sum:", sumArray([1, 2, 3, 4]));              // 10
console.log("Filter:", filterArray([1, 2, 3, 4, 5], n => n % 2 === 0)); // [2, 4]

console.log("Factorial:", factorial(5));                  // 120
console.log("Is Prime:", isPrime(7));                     // true
console.log("Fibonacci:", fibonacci(7));                  // [0, 1, 1, 2, 3, 5, 8]

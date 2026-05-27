/**
 * Algorithm Solver - A versatile solver for common algorithmic problems
 */

class AlgorithmSolver {
  /**
   * Solve linear equations (ax + b = 0)
   * @param {number} a - Coefficient of x
   * @param {number} b - Constant term
   * @returns {number} Solution for x
   */
  solveLinearEquation(a, b) {
    if (a === 0) {
      throw new Error('Coefficient a cannot be zero');
    }
    return -b / a;
  }

  /**
   * Solve quadratic equations (ax² + bx + c = 0)
   * @param {number} a - Coefficient of x²
   * @param {number} b - Coefficient of x
   * @param {number} c - Constant term
   * @returns {object} Solutions with discriminant info
   */
  solveQuadraticEquation(a, b, c) {
    const discriminant = b * b - 4 * a * c;
    
    if (discriminant < 0) {
      return { solutions: [], type: 'complex', discriminant };
    }
    
    const sqrtDisc = Math.sqrt(discriminant);
    const x1 = (-b + sqrtDisc) / (2 * a);
    const x2 = (-b - sqrtDisc) / (2 * a);
    
    return {
      solutions: discriminant === 0 ? [x1] : [x1, x2],
      type: discriminant === 0 ? 'single' : 'double',
      discriminant
    };
  }

  /**
   * Binary search in a sorted array
   * @param {array} arr - Sorted array
   * @param {number} target - Value to find
   * @returns {number} Index of target or -1 if not found
   */
  binarySearch(arr, target) {
    let left = 0, right = arr.length - 1;
    
    while (left <= right) {
      const mid = Math.floor((left + right) / 2);
      if (arr[mid] === target) return mid;
      if (arr[mid] < target) left = mid + 1;
      else right = mid - 1;
    }
    return -1;
  }

  /**
   * Calculate Fibonacci number at position n
   * @param {number} n - Position in Fibonacci sequence
   * @returns {number} Fibonacci number
   */
  fibonacci(n) {
    if (n <= 1) return n;
    let a = 0, b = 1;
    for (let i = 2; i <= n; i++) {
      [a, b] = [b, a + b];
    }
    return b;
  }

  /**
   * Find GCD using Euclidean algorithm
   * @param {number} a - First number
   * @param {number} b - Second number
   * @returns {number} Greatest common divisor
   */
  gcd(a, b) {
    while (b !== 0) {
      [a, b] = [b, a % b];
    }
    return a;
  }

  /**
   * Find LCM of two numbers
   * @param {number} a - First number
   * @param {number} b - Second number
   * @returns {number} Least common multiple
   */
  lcm(a, b) {
    return (a * b) / this.gcd(a, b);
  }

  /**
   * Check if a number is prime
   * @param {number} n - Number to check
   * @returns {boolean} True if prime
   */
  isPrime(n) {
    if (n < 2) return false;
    if (n === 2) return true;
    if (n % 2 === 0) return false;
    
    for (let i = 3; i <= Math.sqrt(n); i += 2) {
      if (n % i === 0) return false;
    }
    return true;
  }

  /**
   * Bubble sort algorithm
   * @param {array} arr - Array to sort
   * @returns {array} Sorted array
   */
  bubbleSort(arr) {
    const result = [...arr];
    const n = result.length;
    
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        if (result[j] > result[j + 1]) {
          [result[j], result[j + 1]] = [result[j + 1], result[j]];
        }
      }
    }
    return result;
  }

  /**
   * Quick sort algorithm
   * @param {array} arr - Array to sort
   * @returns {array} Sorted array
   */
  quickSort(arr) {
    if (arr.length <= 1) return arr;
    
    const pivot = arr[Math.floor(arr.length / 2)];
    const left = arr.filter(x => x < pivot);
    const middle = arr.filter(x => x === pivot);
    const right = arr.filter(x => x > pivot);
    
    return [...this.quickSort(left), ...middle, ...this.quickSort(right)];
  }

  /**
   * Find factorial
   * @param {number} n - Number to calculate factorial for
   * @returns {number} Factorial of n
   */
  factorial(n) {
    if (n < 0) throw new Error('Factorial of negative number');
    if (n === 0 || n === 1) return 1;
    return n * this.factorial(n - 1);
  }

  /**
   * Calculate power (a^b)
   * @param {number} a - Base
   * @param {number} b - Exponent
   * @returns {number} a raised to power b
   */
  power(a, b) {
    if (b === 0) return 1;
    if (b < 0) return 1 / this.power(a, -b);
    return a * this.power(a, b - 1);
  }

  /**
   * Reverse a string
   * @param {string} str - String to reverse
   * @returns {string} Reversed string
   */
  reverseString(str) {
    return str.split('').reverse().join('');
  }

  /**
   * Check if string is palindrome
   * @param {string} str - String to check
   * @returns {boolean} True if palindrome
   */
  isPalindrome(str) {
    const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
    return cleaned === this.reverseString(cleaned);
  }
}

// Example usage
const solver = new AlgorithmSolver();

console.log('=== Equation Solving ===');
console.log('Linear: 2x + 5 = 0 → x =', solver.solveLinearEquation(2, 5));
console.log('Quadratic: x² - 5x + 6 = 0 →', solver.solveQuadraticEquation(1, -5, 6));

console.log('\n=== Search & Prime ===');
console.log('Binary Search 5 in [1,3,5,7,9]:', solver.binarySearch([1, 3, 5, 7, 9], 5));
console.log('Is 17 prime?', solver.isPrime(17));

console.log('\n=== Sorting ===');
console.log('Bubble Sort [64, 34, 25, 12, 22]:', solver.bubbleSort([64, 34, 25, 12, 22]));
console.log('Quick Sort [64, 34, 25, 12, 22]:', solver.quickSort([64, 34, 25, 12, 22]));

console.log('\n=== Math Operations ===');
console.log('GCD(48, 18):', solver.gcd(48, 18));
console.log('LCM(12, 18):', solver.lcm(12, 18));
console.log('Fibonacci(10):', solver.fibonacci(10));
console.log('5!:', solver.factorial(5));

console.log('\n=== String Operations ===');
console.log('Is "racecar" a palindrome?', solver.isPalindrome('racecar'));
console.log('Reverse "hello":', solver.reverseString('hello'));

console.log('Nice work')

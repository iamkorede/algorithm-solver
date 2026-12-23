# Algorithm Solver

## Overview
This repository focuses on solving common algorithmic problems and mathematical exercises in TypeScript with zero external dependencies.

## Features
- Fully typed `AlgorithmSolver` class compatible with Node.js native TypeScript execution
- Equation solving, searching, sorting, number theory, and string utilities
- Edge-case input validation (zero leading coefficients, negative GCD/LCM, non-integer bounds)
- Built-in unit tests using `node:test`

## Getting Started

### Requirements
- Node.js `>= 22.18.0` (native TypeScript type stripping)

### Run & Test
```bash
git clone https://github.com/iamkorede/algorithm-solver.git
cd algorithm-solver

# Run example output
npm start

# Run unit tests
npm test
```

### Programmatic Usage
```ts
import { AlgorithmSolver } from './app.ts';

const solver = new AlgorithmSolver();
console.log(solver.solveQuadraticEquation(1, -5, 6));
console.log(solver.binarySearch([1, 3, 5, 7, 9], 5));
console.log(solver.power(2, 10));
```

## API & Complexity

| Method | Description | Time | Space |
| --- | --- | --- | --- |
| `solveLinearEquation(a, b)` | Solves `ax + b = 0` | O(1) | O(1) |
| `solveQuadraticEquation(a, b, c)` | Solves `ax² + bx + c = 0` with discriminant info | O(1) | O(1) |
| `binarySearch(arr, target)` | Finds `target` in a sorted array | O(log n) | O(1) |
| `fibonacci(n)` | Computes the `n`-th Fibonacci number iteratively | O(n) | O(1) |
| `gcd(a, b)` | Non-negative Euclidean greatest common divisor | O(log min(a, b)) | O(1) |
| `lcm(a, b)` | Non-negative least common multiple (`0` if either input is `0`) | O(log min(a, b)) | O(1) |
| `isPrime(n)` | Trial-division primality test | O(√n) | O(1) |
| `bubbleSort(arr)` | Returns a new sorted array via bubble sort | O(n²) | O(n) |
| `quickSort(arr)` | Returns a new sorted array via three-way quicksort | O(n log n) avg | O(n) |
| `factorial(n)` | Computes `n!` iteratively | O(n) | O(1) |
| `power(a, b)` | Binary exponentiation for integer exponents | O(log \|b\|) | O(1) |
| `reverseString(str)` | Reverses a string | O(n) | O(n) |
| `isPalindrome(str)` | Checks alphanumeric palindrome ignoring case | O(n) | O(n) |

## Contribution
Contributions are welcome! Please feel free to submit a Pull Request with your implementation or any other improvements.
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { AlgorithmSolver } from './app.ts';

const solver = new AlgorithmSolver();

describe('AlgorithmSolver', () => {
  describe('solveLinearEquation', () => {
    it('solves linear equations', () => {
      assert.equal(solver.solveLinearEquation(2, 5), -2.5);
      assert.equal(solver.solveLinearEquation(-4, 8), 2);
      assert.equal(solver.solveLinearEquation(3, 0), -0);
    });

    it('throws when coefficient a is zero', () => {
      assert.throws(() => solver.solveLinearEquation(0, 5), /cannot be zero/);
    });
  });

  describe('solveQuadraticEquation', () => {
    it('returns two real solutions when discriminant > 0', () => {
      assert.deepEqual(solver.solveQuadraticEquation(1, -5, 6), {
        solutions: [3, 2],
        type: 'double',
        discriminant: 1,
      });
    });

    it('returns a single real solution when discriminant === 0', () => {
      assert.deepEqual(solver.solveQuadraticEquation(1, -2, 1), {
        solutions: [1],
        type: 'single',
        discriminant: 0,
      });
    });

    it('returns complex type with no real solutions when discriminant < 0', () => {
      assert.deepEqual(solver.solveQuadraticEquation(1, 0, 1), {
        solutions: [],
        type: 'complex',
        discriminant: -4,
      });
    });

    it('throws when coefficient a is zero', () => {
      assert.throws(() => solver.solveQuadraticEquation(0, 2, 1), /cannot be zero/);
    });
  });

  describe('binarySearch', () => {
    it('finds existing targets and returns -1 when missing', () => {
      const sorted = [1, 3, 5, 7, 9];
      assert.equal(solver.binarySearch(sorted, 1), 0);
      assert.equal(solver.binarySearch(sorted, 5), 2);
      assert.equal(solver.binarySearch(sorted, 9), 4);
      assert.equal(solver.binarySearch(sorted, 4), -1);
      assert.equal(solver.binarySearch([], 5), -1);
    });
  });

  describe('fibonacci', () => {
    it('computes fibonacci numbers accurately', () => {
      assert.equal(solver.fibonacci(0), 0);
      assert.equal(solver.fibonacci(1), 1);
      assert.equal(solver.fibonacci(2), 1);
      assert.equal(solver.fibonacci(10), 55);
    });

    it('rejects negative or non-integer positions', () => {
      assert.throws(() => solver.fibonacci(-1), /non-negative integer/);
      assert.throws(() => solver.fibonacci(3.5), /non-negative integer/);
    });
  });

  describe('gcd and lcm', () => {
    it('returns non-negative gcd including for negative and zero inputs', () => {
      assert.equal(solver.gcd(48, 18), 6);
      assert.equal(solver.gcd(-48, 18), 6);
      assert.equal(solver.gcd(48, -18), 6);
      assert.equal(solver.gcd(0, 7), 7);
      assert.equal(solver.gcd(0, 0), 0);
    });

    it('computes lcm safely including zero and negative inputs', () => {
      assert.equal(solver.lcm(12, 18), 36);
      assert.equal(solver.lcm(-12, 18), 36);
      assert.equal(solver.lcm(0, 5), 0);
      assert.equal(solver.lcm(0, 0), 0);
    });
  });

  describe('isPrime', () => {
    it('identifies primes and non-primes accurately', () => {
      assert.equal(solver.isPrime(-5), false);
      assert.equal(solver.isPrime(0), false);
      assert.equal(solver.isPrime(1), false);
      assert.equal(solver.isPrime(2), true);
      assert.equal(solver.isPrime(3), true);
      assert.equal(solver.isPrime(4), false);
      assert.equal(solver.isPrime(17), true);
      assert.equal(solver.isPrime(25), false);
      assert.equal(solver.isPrime(2.5), false);
    });
  });

  describe('sorting', () => {
    it('bubbleSort sorts without mutating the input array', () => {
      const input = [64, 34, 25, 12, 22, 25];
      const snapshot = [...input];
      assert.deepEqual(solver.bubbleSort(input), [12, 22, 25, 25, 34, 64]);
      assert.deepEqual(input, snapshot);
    });

    it('quickSort sorts without mutating the input array', () => {
      const input = [64, 34, 25, 12, 22, 25];
      const snapshot = [...input];
      assert.deepEqual(solver.quickSort(input), [12, 22, 25, 25, 34, 64]);
      assert.deepEqual(input, snapshot);

      const single = [42];
      const sortedSingle = solver.quickSort(single);
      assert.deepEqual(sortedSingle, [42]);
      assert.notEqual(sortedSingle, single);
    });
  });

  describe('factorial', () => {
    it('computes factorials and validates input', () => {
      assert.equal(solver.factorial(0), 1);
      assert.equal(solver.factorial(1), 1);
      assert.equal(solver.factorial(5), 120);
      assert.throws(() => solver.factorial(-2), /negative number/);
      assert.throws(() => solver.factorial(2.5), /integer/);
    });
  });

  describe('power', () => {
    it('computes positive, zero, negative, fractional, and large integer exponents', () => {
      assert.equal(solver.power(2, 0), 1);
      assert.equal(solver.power(2, 10), 1024);
      assert.equal(solver.power(2, -2), 0.25);
      assert.equal(solver.power(9, 0.5), 3);
      assert.equal(solver.power(1, 100000), 1);
      assert.throws(() => solver.power(0, -1), /zero to a negative power/);
    });
  });

  describe('string operations', () => {
    it('reverses strings', () => {
      assert.equal(solver.reverseString('hello'), 'olleh');
      assert.equal(solver.reverseString(''), '');
    });

    it('checks palindromes ignoring case and punctuation', () => {
      assert.equal(solver.isPalindrome('racecar'), true);
      assert.equal(solver.isPalindrome('A man, a plan, a canal: Panama'), true);
      assert.equal(solver.isPalindrome('algorithm'), false);
    });
  });
});

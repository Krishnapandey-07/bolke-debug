const testcases = {
  max: [
    { args: [[3, 8, 2, 10, 5]], expected: 10 },
    { args: [[-8, -3, -12]], expected: -3 },
    { args: [[7]], expected: 7 }
  ],

  min: [
    { args: [[7, 2, 9, -3]], expected: -3 },
    { args: [[8, 3, 12]], expected: 3 },
    { args: [[5]], expected: 5 }
  ],

  target: [
    { args: [[4, 7, 2], 7], expected: 1 },
    { args: [[1, 2, 3], 8], expected: -1 },
    { args: [[2, 5, 5, 8], 5], expected: 1 }
  ],

  reverse: [
    { args: [[1, 2, 3, 4]], expected: [4, 3, 2, 1] },
    { args: [[5]], expected: [5] },
    { args: [[2, -1, 0]], expected: [0, -1, 2] }
  ],

  duplicates: [
    { args: [[1, 2, 2, 3, 3]], expected: [2, 3] },
    { args: [[1, 2, 3]], expected: [] },
    { args: [[2, 2, 2, 2]], expected: [2] }
  ],

  sort: [
    { args: [[5, 1, 4, 2]], expected: [1, 2, 4, 5] },
    { args: [[3, -1, 0]], expected: [-1, 0, 3] },
    { args: [[5, 5, 2]], expected: [2, 5, 5] }
  ],

  zeroes: [
    { args: [[0, 1, 0, 3, 12]], expected: [1, 3, 12, 0, 0] },
    { args: [[0, 0, 0]], expected: [0, 0, 0] },
    { args: [[1, 2, 3]], expected: [1, 2, 3] }
  ],

  binary: [
    { args: [[1, 3, 5, 7], 5], expected: 2 },
    { args: [[1, 3, 5, 7], 4], expected: -1 },
    { args: [[9], 9], expected: 0 }
  ]
};

export default testcases;

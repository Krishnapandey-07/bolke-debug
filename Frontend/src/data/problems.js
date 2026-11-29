const problems = [
  {
    id: "max",
    title: "Find Maximum",
    difficulty: "Easy",
    task: "Find the largest element in an array.",
    input: "[3, 8, 2, 10, 5]",
    output: "10",
    constraints: ["1 ≤ n ≤ 100000", "-10⁹ ≤ arr[i] ≤ 10⁹"],
    hints: [
      "Compare the elements one by one.",
      "Keep track of the largest value encountered.",
      "Initialize your maximum using the first element and update it whenever a larger element appears."
    ]
  },
  {
    id: "min",
    title: "Find Minimum",
    difficulty: "Easy",
    task: "Find the smallest element in an array.",
    input: "[7, 2, 9, -3]",
    output: "-3",
    constraints: ["1 ≤ n ≤ 100000"],
    hints: [
      "Think about comparing two numbers.",
      "Maintain the smallest value seen so far.",
      "Start with the first element and update whenever you find a smaller value."
    ]
  },
  {
    id: "target",
    title: "Find Target",
    difficulty: "Easy",
    task: "Return the first index of the target, or -1 if absent.",
    input: "[4, 7, 2], target = 7",
    output: "1",
    constraints: ["1 ≤ n ≤ 100000", "Zero-based indexing"],
    hints: [
      "Check the elements individually.",
      "Compare each element with the target.",
      "Return its index when found, otherwise return -1."
    ]
  },
  {
    id: "reverse",
    title: "Reverse Array",
    difficulty: "Easy",
    task: "Return the array in reverse order.",
    input: "[1, 2, 3, 4]",
    output: "[4, 3, 2, 1]",
    constraints: ["1 ≤ n ≤ 100000"],
    hints: [
      "Think about both ends of the array.",
      "Swap the first and last elements.",
      "Use two pointers and move them towards each other."
    ]
  },
  {
    id: "duplicates",
    title: "Find Duplicates",
    difficulty: "Easy",
    task: "Return all distinct values appearing more than once, in any order.",
    input: "[1, 2, 2, 3, 3]",
    output: "[2, 3]",
    constraints: ["1 ≤ n ≤ 100000"],
    hints: [
      "Remember which elements you have already visited.",
      "Consider using a set or frequency map.",
      "Collect repeated values without adding them multiple times."
    ]
  },
  {
    id: "sort",
    title: "Sort Array",
    difficulty: "Medium",
    task: "Sort the array in ascending order.",
    input: "[5, 1, 4, 2]",
    output: "[1, 2, 4, 5]",
    constraints: ["1 ≤ n ≤ 1000"],
    hints: [
      "Compare elements to determine their order.",
      "Swap adjacent elements if they are incorrectly ordered.",
      "Repeat until sorted, or consider another sorting algorithm."
    ]
  },
  {
    id: "zeroes",
    title: "Move Zeroes",
    difficulty: "Easy",
    task: "Move zeroes to the end, preserving nonzero order.",
    input: "[0, 1, 0, 3, 12]",
    output: "[1, 3, 12, 0, 0]",
    constraints: ["1 ≤ n ≤ 100000"],
    hints: [
      "Focus on nonzero elements first.",
      "Track where the next nonzero element belongs.",
      "Place the nonzero elements in order and fill the rest with zeroes."
    ]
  },
  {
    id: "binary",
    title: "Binary Search",
    difficulty: "Medium",
    task: "Find the target index in a sorted array, or return -1.",
    input: "[1, 3, 5, 7], target = 5",
    output: "2",
    constraints: ["1 ≤ n ≤ 100000", "Sorted distinct integers"],
    hints: [
      "Take advantage of the sorted array.",
      "Compare the middle element with the target.",
      "Eliminate half of the search space after each comparison."
    ]
  }
];

export default problems;

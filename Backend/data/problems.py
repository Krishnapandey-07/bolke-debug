PROBLEMS = {
    "max": {
        "title": "Find Maximum",
        "task": "Find the largest element in an array.",
        "approach": "Track the largest element while traversing the array, or use another correct maximum-finding approach.",
        "edge_case": "What happens when every element is negative?",
        "example": [-8, -3, -12],
        "expected": -3,
        "hint": "Initialize the maximum with the first element rather than zero."
    },
    "min": {
        "title": "Find Minimum",
        "task": "Find the smallest element in an array.",
        "approach": "Track the smallest element while traversing the array.",
        "edge_case": "What happens when every element is positive?",
        "example": [8, 3, 12],
        "expected": 3,
        "hint": "Start with the first element and update when you find a smaller value."
    },
    "target": {
        "title": "Find Target",
        "task": "Return the first index of the target or -1 if absent.",
        "approach": "Compare each element with the target and return the first matching index.",
        "edge_case": "What will you return if the target does not exist?",
        "example": [1, 3, 5],
        "expected": -1,
        "hint": "Remember to handle the case where the target is absent."
    },
    "reverse": {
        "title": "Reverse Array",
        "task": "Return the array in reverse order.",
        "approach": "Use two pointers and swap opposite elements, or construct a reversed array.",
        "edge_case": "What happens when the array contains only one element?",
        "example": [5],
        "expected": [5],
        "hint": "Use pointers at opposite ends and move them towards each other."
    },
    "duplicates": {
        "title": "Find Duplicates",
        "task": "Return distinct values appearing more than once.",
        "approach": "Use a frequency map, sets, or sorting to identify repeated values without returning repeated duplicates.",
        "edge_case": "If a number appears three times, how many times should it appear in the result?",
        "example": [2, 2, 2, 4],
        "expected": [2],
        "hint": "Track frequencies and include each duplicate only once."
    },
    "sort": {
        "title": "Sort Array",
        "task": "Sort the array in ascending order.",
        "approach": "Explain any valid sorting method or built-in sort and why it produces ascending order.",
        "edge_case": "What happens when the array is already sorted?",
        "example": [1, 2, 3],
        "expected": [1, 2, 3],
        "hint": "Think about comparing elements and placing them in their correct order."
    },
    "zeroes": {
        "title": "Move Zeroes",
        "task": "Move zeroes to the end while preserving the order of nonzero elements.",
        "approach": "Collect or reposition nonzero elements in order, then fill remaining positions with zeroes.",
        "edge_case": "How will you preserve the order of nonzero elements?",
        "example": [0, 4, 0, 2],
        "expected": [4, 2, 0, 0],
        "hint": "Place nonzero elements first without changing their relative order."
    },
    "binary": {
        "title": "Binary Search",
        "task": "Find the target index in a sorted array or return -1.",
        "approach": "Compare the middle element with the target and repeatedly eliminate half of the search space.",
        "edge_case": "What happens when the search range becomes empty?",
        "example": [1, 3, 5, 7],
        "expected": -1,
        "hint": "Maintain left and right boundaries and update them after comparing the middle element."
    }
}

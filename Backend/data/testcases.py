SIGNATURES = {
    "max": ("findMax", "int"),
    "min": ("findMin", "int"),
    "target": ("findTarget", "int"),
    "reverse": ("reverseArray", "int[]"),
    "duplicates": ("findDuplicates", "int[]"),
    "sort": ("sortArray", "int[]"),
    "zeroes": ("moveZeroes", "int[]"),
    "binary": ("binarySearch", "int")
}


INPUTS = {
    "max": [
        [[3, 8, 2, 10, 5]],
        [[-8, -3, -12]],
        [[7]],
        [[5, 5, 5, 5]],
        [[0, -1, -2]],
        [[1, 2, 3, 4, 5]],
        [[5, 4, 3, 2, 1]],
        [[-1000000000, 1000000000]],
        [[-1, -1, -1]],
        [[12, 15, 9, 20, 3]]
    ],

    "min": [
        [[7, 2, 9, -3]],
        [[8, 3, 12]],
        [[5]],
        [[-8, -3, -12]],
        [[4, 4, 4]],
        [[0, 2, 8]],
        [[1, 2, 3]],
        [[3, 2, 1]],
        [[-1000000000, 1000000000]],
        [[15, 25, 3, 7]]
    ],

    "target": [
        [[4, 7, 2], 7],
        [[1, 2, 3], 8],
        [[2, 5, 5, 8], 5],
        [[5], 5],
        [[5], 6],
        [[1, 1, 1], 1],
        [[-5, -2, 0], -2],
        [[4, 2, 9], 9],
        [[0, 0, 1], 0],
        [[7, 8, 9], 7]
    ],

    "reverse": [
        [[1, 2, 3, 4]],
        [[5]],
        [[2, -1, 0]],
        [[1, 2]],
        [[5, 5, 5]],
        [[1, 2, 3]],
        [[0, 0, 1]],
        [[-3, -2, -1]],
        [[1, 2, 3, 4, 5, 6]],
        [[9, 8, 7, 6]]
    ],

    "duplicates": [
        [[1, 2, 2, 3, 3]],
        [[1, 2, 3]],
        [[2, 2, 2, 2]],
        [[1]],
        [[-1, -1, 2]],
        [[0, 0, 0]],
        [[3, 2, 1, 3, 2, 1]],
        [[1, 1, 2, 3]],
        [[8, 9, 8, 9]],
        [[5, 6, 7, 8]]
    ],

    "sort": [
        [[5, 1, 4, 2]],
        [[3, -1, 0]],
        [[5, 5, 2]],
        [[1]],
        [[1, 2, 3, 4]],
        [[4, 3, 2, 1]],
        [[-1, -5, -3]],
        [[0, 0, 0]],
        [[8, 2, 9, 2, 1]],
        [[1000000000, -1000000000]]
    ],

    "zeroes": [
        [[0, 1, 0, 3, 12]],
        [[0, 0, 0]],
        [[1, 2, 3]],
        [[0]],
        [[5]],
        [[0, 0, 1]],
        [[1, 0, 0]],
        [[0, -1, 0, 2]],
        [[1, 0, 2, 0, 3]],
        [[0, 5, 0, 0, 7]]
    ],

    "binary": [
        [[1, 3, 5, 7], 5],
        [[1, 3, 5, 7], 4],
        [[9], 9],
        [[9], 2],
        [[1, 2], 1],
        [[1, 2], 2],
        [[-5, -2, 0, 3], -2],
        [[1, 3, 5, 7, 9], 9],
        [[1, 3, 5, 7, 9], 1],
        [[1, 3, 5, 7, 9], 10]
    ]
}


def expected_output(problem_id, args):
    arr = args[0]

    if problem_id == "max":
        return max(arr)

    if problem_id == "min":
        return min(arr)

    if problem_id in ("target", "binary"):
        target = args[1]
        return arr.index(target) if target in arr else -1

    if problem_id == "reverse":
        return arr[::-1]

    if problem_id == "duplicates":
        from collections import Counter

        return sorted(
            value
            for value, count in Counter(arr).items()
            if count > 1
        )

    if problem_id == "sort":
        return sorted(arr)

    if problem_id == "zeroes":
        return (
            [value for value in arr if value != 0]
            + [0] * arr.count(0)
        )

    raise ValueError("Unknown problem")


def get_testcases(problem_id, action):
    inputs = INPUTS[problem_id]

    if action == "run":
        inputs = inputs[:3]

    return [
        {
            "args": args,
            "expected": expected_output(problem_id, args)
        }
        for args in inputs
    ]

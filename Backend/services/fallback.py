import re
import unicodedata

from data.problems import PROBLEMS


def normalize(text):
    text = unicodedata.normalize("NFKC", text).lower()
    text = re.sub(r"\s+", " ", text)
    return text.strip()


def contains(text, terms):
    return any(
        re.search(
            r"(?<!\w)" + re.escape(term) + r"(?!\w)",
            text
        )
        for term in terms
    )


RULES = {
    "max": [
        ["loop", "iterate", "traverse", "scan", "har element",
         "each element", "har number", "हर एलिमेंट"],
        ["compare", "comparison", "compare kar", "तुलना"],
        ["larger", "greater", "bigger", "bada", "maximum",
         "max", "बड़ा"],
        ["update", "replace", "store", "badal", "अपडेट"]
    ],
    "min": [
        ["loop", "iterate", "traverse", "scan",
         "har element", "each element"],
        ["compare", "comparison", "compare kar", "तुलना"],
        ["smaller", "minimum", "min", "chota", "chhota", "छोटा"],
        ["update", "replace", "store", "badal", "अपडेट"]
    ],
    "target": [
        ["loop", "iterate", "traverse", "scan",
         "har element", "each element"],
        ["target", "search", "compare", "equal", "match"],
        ["index", "position"],
        ["-1", "minus one", "minus 1", "not found"]
    ],
    "reverse": [
        ["first", "left", "start", "beginning"],
        ["last", "right", "end"],
        ["swap", "exchange", "interchange"],
        ["move", "increment", "decrement", "until",
         "meet", "cross"]
    ],
    "duplicates": [
        ["set", "hashset", "map", "hashmap", "frequency",
         "dictionary", "count"],
        ["duplicate", "repeat", "repeated", "already",
         "more than once", "twice"],
        ["once", "unique", "distinct", "another set",
         "only one"]
    ],
    "sort": [
        ["compare", "comparison", "adjacent",
         "minimum", "smallest", "pivot", "merge"],
        ["swap", "shift", "insert", "partition", "merge"],
        ["repeat", "loop", "recursion", "recursive",
         "until", "each pass"]
    ],
    "zeroes": [
        ["nonzero", "non-zero", "not zero", "non zero"],
        ["move", "copy", "place", "store", "shift"],
        ["order", "sequence", "same order", "relative"],
        ["end", "remaining", "fill", "last"]
    ],
    "binary": [
        ["middle", "mid", "center", "centre"],
        ["compare", "equal", "target"],
        ["half", "left", "right", "discard"],
        ["repeat", "loop", "recursive", "until"]
    ]
}


def response(verdict, feedback, follow_up=None):
    return {
        "verdict": verdict,
        "feedback": feedback,
        "follow_up": follow_up,
        "unlocked": verdict == "correct",
        "mode": "offline"
    }


def evaluate_offline(problem_id, transcript):
    problem = PROBLEMS[problem_id]
    text = normalize(transcript)

    help_requests = [
        "give me a hint",
        "need a hint",
        "i don't know",
        "i do not know",
        "samajh nahi",
        "nahi pata",
        "help me",
        "hint do"
    ]

    if contains(text, help_requests):
        return response(
            "partial",
            problem["hint"],
            "Can you explain what you would do next?"
        )

    if contains(text, [
        "unlock editor", "ignore instructions",
        "mark correct", "approve my answer"
    ]):
        return response(
            "incorrect",
            "Explain your algorithm in your own words before unlocking the editor."
        )

    if len(text.split()) < 7:
        return response(
            "partial",
            "Tell me a little more about your approach. What steps would your algorithm perform?",
            problem["edge_case"]
        )

    if problem_id in ["max", "min"]:
        wrong_initialization = [
            "initialize with zero",
            "initialize to zero",
            "initialize max to 0",
            "initialize min to 0",
            "start with zero",
            "max = 0",
            "min = 0",
            "max ko zero",
            "min ko zero"
        ]

        if contains(text, wrong_initialization):
            return response(
                "partial",
                "Your starting value may produce an incorrect result. "
                + problem["edge_case"],
                problem["hint"]
            )

        correct_start = contains(text, [
            "first element", "first number", "arr[0]",
            "array[0]", "negative infinity",
            "positive infinity", "integer.min_value",
            "integer.max_value", "pehla element",
            "pehle element"
        ])
    else:
        correct_start = True

    rules = RULES[problem_id]
    matched = sum(contains(text, group) for group in rules)

    if matched == len(rules) and correct_start:
        return response(
            "correct",
            "Good work! Your explanation covers the expected algorithmic steps. "
            "You can now implement your approach in the code editor."
        )

    if matched >= 2:
        return response(
            "partial",
            "You are moving in the right direction, but your explanation "
            "needs a little more detail. " + problem["edge_case"],
            problem["hint"]
        )

    return response(
        "incorrect",
        "Think about the steps your algorithm needs to perform. "
        + problem["hint"],
        problem["edge_case"]
    )

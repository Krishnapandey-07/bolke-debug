const signatures = {
  max: {
    name: "findMax",
    javaReturn: "int",
    javaArgs: "int[] arr",
    args: "arr"
  },
  min: {
    name: "findMin",
    javaReturn: "int",
    javaArgs: "int[] arr",
    args: "arr"
  },
  target: {
    name: "findTarget",
    javaReturn: "int",
    javaArgs: "int[] arr, int target",
    args: "arr, target"
  },
  reverse: {
    name: "reverseArray",
    javaReturn: "int[]",
    javaArgs: "int[] arr",
    args: "arr"
  },
  duplicates: {
    name: "findDuplicates",
    javaReturn: "int[]",
    javaArgs: "int[] arr",
    args: "arr"
  },
  sort: {
    name: "sortArray",
    javaReturn: "int[]",
    javaArgs: "int[] arr",
    args: "arr"
  },
  zeroes: {
    name: "moveZeroes",
    javaReturn: "int[]",
    javaArgs: "int[] arr",
    args: "arr"
  },
  binary: {
    name: "binarySearch",
    javaReturn: "int",
    javaArgs: "int[] arr, int target",
    args: "arr, target"
  }
};

export function getSignature(problemId) {
  return signatures[problemId];
}

export function getStarterCode(problemId, language) {
  const signature = signatures[problemId];

  if (!signature) {
    throw new Error("Unknown problem");
  }

  const { name, javaReturn, javaArgs, args } = signature;

  switch (language) {
    case "java":
      return `class Solution {
    public ${javaReturn} ${name}(${javaArgs}) {
        // Write your code here

    }
}`;

    case "python":
      return `class Solution:
    def ${name}(self, ${args}):
        # Write your code here
        pass
`;

    case "javascript":
      return `function ${name}(${args}) {
    // Write your code here

}`;

    default:
      throw new Error("Unsupported language");
  }
}

export function getAllStarters(problemId) {
  return {
    python: getStarterCode(problemId, "python"),
    java: getStarterCode(problemId, "java"),
    javascript: getStarterCode(problemId, "javascript")
  };
}

export const sampleArrayProblem = {
  title: "Two Sum",
  description:
    "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",

  difficulty: "EASY",

  tags: ["Array", "Hash Map"],

  constraints:
    "2 <= nums.length <= 10^4\n-10^9 <= nums[i] <= 10^9\nOnly one valid answer exists.",

  hints:
    "Use a hash map to store previously seen numbers and check for the complement.",

  editorial:
    "Traverse the array once while storing elements in a hash map. For each element, check if the complement (target - current element) already exists. If yes, return their indices. This approach works in O(n) time.",

  testCases: [
    {
      input: "[2,7,11,15]\n9",
      output: "[0,1]",
    },
    {
      input: "[3,2,4]\n6",
      output: "[1,2]",
    },
    {
      input: "[3,3]\n6",
      output: "[0,1]",
    },
  ],

  examples: {
    JAVASCRIPT: {
      input: "nums = [2,7,11,15], target = 9",
      output: "[0,1]",
      explanation: "nums[0] + nums[1] = 2 + 7 = 9",
    },
    PYTHON: {
      input: "nums = [3,2,4], target = 6",
      output: "[1,2]",
      explanation: "nums[1] + nums[2] = 2 + 4 = 6",
    },
    JAVA: {
      input: "nums = [3,3], target = 6",
      output: "[0,1]",
      explanation: "nums[0] + nums[1] = 3 + 3 = 6",
    },
  },

  codeSnippets: {
    JAVASCRIPT: `/**
* @param {number[]} nums
* @param {number} target
* @return {number[]}
*/
function twoSum(nums, target) {
  // Write your code here
}

// Input parsing
const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  terminal: false
});

let input = [];
rl.on("line", (line) => input.push(line));
rl.on("close", () => {
  const nums = JSON.parse(input[0]);
  const target = parseInt(input[1]);
  const result = twoSum(nums, target);
  console.log(JSON.stringify(result));
});`,

    PYTHON: `class Solution:
  def twoSum(self, nums, target):
      # Write your code here
      pass

# Input parsing
if __name__ == "__main__":
  import sys

  nums = eval(sys.stdin.readline().strip())
  target = int(sys.stdin.readline().strip())

  sol = Solution()
  result = sol.twoSum(nums, target)
  print(result)`,

    JAVA: `import java.util.*;

class Main {
  public int[] twoSum(int[] nums, int target) {
      // Write your code here
      return new int[]{};
  }

  public static void main(String[] args) {
      Scanner sc = new Scanner(System.in);

      String[] parts = sc.nextLine()
                          .replace("[", "")
                          .replace("]", "")
                          .split(",");

      int[] nums = new int[parts.length];
      for (int i = 0; i < parts.length; i++) {
          nums[i] = Integer.parseInt(parts[i].trim());
      }

      int target = Integer.parseInt(sc.nextLine().trim());

      Main main = new Main();
      int[] result = main.twoSum(nums, target);

      System.out.println(Arrays.toString(result));
      sc.close();
  }
}`,
  },

  referenceSolutions: {
    JAVASCRIPT: `/**
* @param {number[]} nums
* @param {number} target
* @return {number[]}
*/
function twoSum(nums, target) {
  const map = new Map();

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(nums[i], i);
  }

  return [];
}`,

    PYTHON: `class Solution:
  def twoSum(self, nums, target):
      seen = {}

      for i, num in enumerate(nums):
          complement = target - num
          if complement in seen:
              return [seen[complement], i]
          seen[num] = i

      return []`,

    JAVA: `import java.util.*;

class Solution {
  public int[] twoSum(int[] nums, int target) {
      Map<Integer, Integer> map = new HashMap<>();

      for (int i = 0; i < nums.length; i++) {
          int complement = target - nums[i];
          if (map.containsKey(complement)) {
              return new int[]{map.get(complement), i};
          }
          map.put(nums[i], i);
      }

      return new int[]{};
  }
}`,
  },
};

export const sampleBinarySearchProblem = {
  title: "Binary Search",

  description:
    "Given a sorted array of integers nums and a target value, return the index if the target is found. If not, return -1.",

  difficulty: "EASY",

  tags: ["Binary Search", "Array"],

  constraints:
    "1 <= nums.length <= 10^5\n-10^4 <= nums[i], target <= 10^4\nArray is sorted in ascending order.",

  hints:
    "Compare the target with the middle element and reduce the search space by half each time.",

  editorial:
    "Binary search works by repeatedly dividing the search interval in half. If the target is equal to the middle element, return its index. Otherwise, search the left or right half depending on the comparison. This achieves O(log n) time complexity.",

  testCases: [
    {
      input: "[-1,0,3,5,9,12]\n9",
      output: "4",
    },
    {
      input: "[-1,0,3,5,9,12]\n2",
      output: "-1",
    },
    {
      input: "[1]\n1",
      output: "0",
    },
  ],

  examples: {
    JAVASCRIPT: {
      input: "nums = [1,2,3,4,5], target = 4",
      output: "3",
      explanation: "The target 4 is found at index 3.",
    },
    PYTHON: {
      input: "nums = [1,2,3], target = 2",
      output: "1",
      explanation: "The target 2 is located at index 1.",
    },
    JAVA: {
      input: "nums = [1], target = 1",
      output: "0",
      explanation: "Only one element exists and it matches the target.",
    },
  },

  codeSnippets: {
    JAVASCRIPT: `/**
* @param {number[]} nums
* @param {number} target
* @return {number}
*/
function search(nums, target) {
  // Write your code here
}

// Input parsing
const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  terminal: false
});

let input = [];
rl.on("line", (line) => input.push(line));
rl.on("close", () => {
  const nums = JSON.parse(input[0]);
  const target = parseInt(input[1]);
  const result = search(nums, target);
  console.log(result);
});`,

    PYTHON: `class Solution:
  def search(self, nums, target):
      # Write your code here
      pass

# Input parsing
if __name__ == "__main__":
  import sys

  nums = eval(sys.stdin.readline().strip())
  target = int(sys.stdin.readline().strip())

  sol = Solution()
  result = sol.search(nums, target)
  print(result)`,

    JAVA: `import java.util.*;

class Main {
  public int search(int[] nums, int target) {
      // Write your code here
      return -1;
  }

  public static void main(String[] args) {
      Scanner sc = new Scanner(System.in);

      String[] parts = sc.nextLine()
                          .replace("[", "")
                          .replace("]", "")
                          .split(",");

      int[] nums = new int[parts.length];
      for (int i = 0; i < parts.length; i++) {
          nums[i] = Integer.parseInt(parts[i].trim());
      }

      int target = Integer.parseInt(sc.nextLine().trim());

      Main main = new Main();
      int result = main.search(nums, target);

      System.out.println(result);
      sc.close();
  }
}`,
  },

  referenceSolutions: {
    JAVASCRIPT: `/**
* @param {number[]} nums
* @param {number} target
* @return {number}
*/
function search(nums, target) {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (nums[mid] === target) {
      return mid;
    }

    if (nums[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return -1;
}`,

    PYTHON: `class Solution:
  def search(self, nums, target):
      left, right = 0, len(nums) - 1

      while left <= right:
          mid = (left + right) // 2

          if nums[mid] == target:
              return mid
          elif nums[mid] < target:
              left = mid + 1
          else:
              right = mid - 1

      return -1`,

    JAVA: `import java.util.*;

class Solution {
  public int search(int[] nums, int target) {
      int left = 0;
      int right = nums.length - 1;

      while (left <= right) {
          int mid = left + (right - left) / 2;

          if (nums[mid] == target) {
              return mid;
          } else if (nums[mid] < target) {
              left = mid + 1;
          } else {
              right = mid - 1;
          }
      }

      return -1;
  }
}`,
  },
};

export const sampleDPProblem = {
  title: "Maximum Subarray",

  description:
    "Find the contiguous subarray which has the largest sum and return its sum.",

  difficulty: "MEDIUM",

  tags: ["Dynamic Programming", "Array", "Kadane"],

  constraints:
    "1 <= nums.length <= 10^5\n-10^4 <= nums[i] <= 10^4",

  hints:
    "Maintain a running subarray sum. Reset it when it becomes smaller than the current element.",

  editorial:
    "This problem can be solved using Kadane’s Algorithm. At each index, decide whether to extend the previous subarray or start a new one. Track the maximum sum encountered during the iteration. This approach runs in O(n) time and O(1) space.",

  testCases: [
    {
      input: "[-2,1,-3,4,-1,2,1,-5,4]",
      output: "6",
    },
    {
      input: "[1]",
      output: "1",
    },
    {
      input: "[5,4,-1,7,8]",
      output: "23",
    },
    {
      input: "[-1]",
      output: "-1",
    },
  ],

  examples: {
    JAVASCRIPT: {
      input: "nums = [-2,1,-3,4,-1,2,1,-5,4]",
      output: "6",
      explanation:
        "The subarray [4,-1,2,1] has the largest sum = 6.",
    },
    PYTHON: {
      input: "nums = [5,4,-1,7,8]",
      output: "23",
      explanation:
        "The entire array forms the maximum subarray with sum 23.",
    },
    JAVA: {
      input: "nums = [-1]",
      output: "-1",
      explanation:
        "Only one element exists, so the maximum subarray sum is -1.",
    },
  },

  codeSnippets: {
    JAVASCRIPT: `/**
* @param {number[]} nums
* @return {number}
*/
function maxSubArray(nums) {
  // Write your code here
}

// Input parsing
const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  terminal: false
});

let input = [];
rl.on("line", (line) => input.push(line));
rl.on("close", () => {
  const nums = JSON.parse(input[0]);
  const result = maxSubArray(nums);
  console.log(result);
});`,

    PYTHON: `class Solution:
  def maxSubArray(self, nums):
      # Write your code here
      pass

# Input parsing
if __name__ == "__main__":
  import sys

  nums = eval(sys.stdin.readline().strip())

  sol = Solution()
  result = sol.maxSubArray(nums)
  print(result)`,

    JAVA: `import java.util.*;

class Main {
  public int maxSubArray(int[] nums) {
      // Write your code here
      return 0;
  }

  public static void main(String[] args) {
      Scanner sc = new Scanner(System.in);

      String[] parts = sc.nextLine()
                          .replace("[", "")
                          .replace("]", "")
                          .split(",");

      int[] nums = new int[parts.length];
      for (int i = 0; i < parts.length; i++) {
          nums[i] = Integer.parseInt(parts[i].trim());
      }

      Main main = new Main();
      int result = main.maxSubArray(nums);

      System.out.println(result);
      sc.close();
  }
}`,
  },

  referenceSolutions: {
    JAVASCRIPT: `/**
* @param {number[]} nums
* @return {number}
*/
function maxSubArray(nums) {
  let currentSum = nums[0];
  let maxSum = nums[0];

  for (let i = 1; i < nums.length; i++) {
    currentSum = Math.max(nums[i], currentSum + nums[i]);
    maxSum = Math.max(maxSum, currentSum);
  }

  return maxSum;
}`,

    PYTHON: `class Solution:
  def maxSubArray(self, nums):
      current_sum = nums[0]
      max_sum = nums[0]

      for n in nums[1:]:
          current_sum = max(n, current_sum + n)
          max_sum = max(max_sum, current_sum)

      return max_sum`,

    JAVA: `class Solution {
  public int maxSubArray(int[] nums) {
      int currentSum = nums[0];
      int maxSum = nums[0];

      for (int i = 1; i < nums.length; i++) {
          currentSum = Math.max(nums[i], currentSum + nums[i]);
          maxSum = Math.max(maxSum, currentSum);
      }

      return maxSum;
  }
}`,
  },
};

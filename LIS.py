def longestincreasingsubsequence(arr):
    if not arr:
        return 0

    n = len(arr)
    lis = [1] * n  # Initialize LIS values for all indexes

    # Compute LIS values in a bottom-up manner
    for i in range(1, n):
        for j in range(i):
            if arr[i] > arr[j] and lis[i] < lis[j] + 1:
                lis[i] = lis[j] + 1

    # Return the maximum value from the LIS array
    return max(lis)
if __name__ == "__main__":
    arr = list(map(int, input("Enter the numbers separated by space: ").split()))
    result = longestincreasingsubsequence(arr)
    print(f"The length of the longest increasing subsequence is: {result}")  # Example usage, should return the length of the LIS for the input array
    print(f"The longest increasing subsequence is: {arr}")  # This line is just
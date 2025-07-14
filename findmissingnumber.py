def missingNumber(arr, n):
    total = (n * (n + 1)) // 2
    sum_of_array = sum(arr)
    return total - sum_of_array
number = int(input("Enter the value of n: "))
arr = list(map(int, input("Enter the elements of the array separated by space: ").split()))
if len(arr) != number - 1:
    print("Invalid input: The array must contain n-1 elements.")
else:
    missing_num = missingNumber(arr, number)
    print(f"The missing number is: {missing_num}")
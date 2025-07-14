def SumOfDigits(n):

    if n <0:
        return 0
    if n == 0:
        return 0
    return n % 10 + SumOfDigits(n // 10)

print(SumOfDigits(int(input("Enter the value : "))))  # Example usage, should return 6
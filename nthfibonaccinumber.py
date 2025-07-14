def nthfiboaccin(n):
    if n < 0:
        return "Invalid input"
    elif n == 0:
        return 0
    elif n == 1:
        return 1
    else:
        a, b = 0, 1
        for _ in range(2, n + 1):
            a, b = b, a + b
        return b
    
if __name__ == "__main__":
    n = int(input("Enter the position of the Fibonacci number to find: "))
    result = nthfiboaccin(n)
    print(f"The {n}th Fibonacci number is: {result}")  # Example usage, should return the nth Fibonacci number
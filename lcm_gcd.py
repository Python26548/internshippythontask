def LCM(n, m):
    """Calculate the Least Common Multiple of two numbers."""
    if n == 0 or m == 0:
        return 0
    greater = max(n, m)
    while True:
        if greater % n == 0 and greater % m == 0:
            return greater
        greater += 1

def GCD(n, m):
    """Calculate the Greatest Common Divisor of two numbers."""
    while m:
        n, m = m, n % m
    return n
print(LCM(12, 15))  # Example usage, should return 60
print(GCD(12, 15))  # Example usage, should return 3
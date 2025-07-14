def primeno(n):
    """Check if a number is prime."""
    if n <= 1:
        return False
    for i in range(2, int(n**0.5) + 1):
        if n % i == 0:
            return False
    return True

print(primeno(11))  # Example usage, should return True
print(primeno(4))   # Example usage, should return False
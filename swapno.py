def swapno(a, b):
    if a == b:
        return a, b
    return b, a
print(swapno(5, 10))  # Example usage, should return (10, 5)
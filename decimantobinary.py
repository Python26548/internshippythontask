def dectobinary(n):
    if n < 0:
        return "Invalid input"
    if n == 0:
        return "0"
    binary = ""
    while n > 0:
        binary = str(n % 2) + binary
        n //= 2
    return binary

print(dectobinary(int(input("Enter the value"))))  # Example usage, should return '1010'

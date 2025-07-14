def pythagoreanTriplet(a, b, c):
    return a * a + b * b == c * c
if __name__ == "__main__":
    a = int(input("Enter the first number: "))
    b = int(input("Enter the second number: "))
    c = int(input("Enter the third number: "))
    if pythagoreanTriplet(a, b, c):
        print(f"The numbers {a}, {b}, and {c} form a Pythagorean triplet.")
    else:
        print(f"The numbers {a}, {b}, and {c} do not form a Pythagorean triplet.")  # Example usage, should return True or False based on the triplet condition
# Example usage, should return True or False based on the Pythagorean triplet condition
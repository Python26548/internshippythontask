def tableofno(n):
    if n < 0:
        return "Invalid input"
    if n == 0:
        return "Table of 0 is not defined"
    for i in range(1, 11):
        print(f"{n} x {i} = {n * i}")

number = int(input("Enter a number to print its multiplication table: "))
tableofno(number)  # Example usage, should print the multiplication table of the given number
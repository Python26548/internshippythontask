string=input("Enter a string: ")
def string_length(s):
    if s == "":
        return 0
    else:
        return 1 + string_length(s[1:])
print("Length of the string is:", string_length(string))  # Example usage

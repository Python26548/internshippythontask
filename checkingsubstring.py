def substring(s, sub):
    if len(sub) == 0:
        return True
    if len(s) == 0:
        return False
    if s[0] == sub[0]:
        return substring(s[1:], sub[1:])
    else:
        return substring(s[1:], sub)
    
string = input("Enter a string: ")
substring_to_check = input("Enter the substring to check: ")
if substring(string, substring_to_check):
    print(f"The substring '{substring_to_check}' is present in the string '{string}'.")
else:
    print(f"The substring '{substring_to_check}' is not present in the string '{string}'.")
# Example usage, should return True or False based on the presence of the substring

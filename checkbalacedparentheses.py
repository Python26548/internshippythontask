def checkparentheses(s):
    stack = []
    parentheses = {'(': ')', '{': '}', '[': ']'}

    for char in s:
        if char in parentheses:
            stack.append(char)
        elif char in parentheses.values():
            if not stack or parentheses[stack.pop()] != char:
                return False

    return len(stack) == 0
if __name__ == "__main__":
    input_string = input("Enter a string to check for balanced parentheses: ")
    if checkparentheses(input_string):
        print("The parentheses are balanced.")
    else:
        print("The parentheses are not balanced.")  # Example usage, should return True or False based on the balance of parentheses
        
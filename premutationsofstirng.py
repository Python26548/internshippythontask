def permutationsofstring(s):
    if len(s) == 0:
        return ['']
    permutations = []
    for i in range(len(s)):
        char = s[i]
        remaining = s[:i] + s[i+1:]
        for p in permutationsofstring(remaining):
            permutations.append(char + p)
    return permutations

if __name__ == "__main__":
    input_string = input("Enter a string to find its permutations: ")
    result = permutationsofstring(input_string)
    print(f"Permutations of '{input_string}': {result}")  # Example usage, should return all permutations of the input string
    print(f"Total permutations: {len(result)}")  # Print the total number of
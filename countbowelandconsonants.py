name = input("Enter your name: ")
def count_vowels_and_consonants(s):
    vowels = "aeiouAEIOU"
    count_vowels = 0
    count_consonants = 0

    for char in s:
        if char.isalpha():  # Check if the character is a letter
            if char in vowels:
                count_vowels += 1
            else:
                count_consonants += 1

    return count_vowels, count_consonants
vowels_count, consonants_count = count_vowels_and_consonants(name)
print(f"Number of vowels: {vowels_count}")
print(f"Number of consonants: {consonants_count}")  # Example usage,
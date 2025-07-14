def checklongestword(sentence):
    words = sentence.split()
    longest_word = max(words, key=len)
    return longest_word
if __name__ == "__main__":
    sentence = input("Enter a sentence: ")
    longest_word = checklongestword(sentence)
    print(f"The longest word in the sentence is: '{longest_word}'")  # Example usage, should return the longest word in the input sentence
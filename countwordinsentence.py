def countsentence(sentence):
    words = sentence.split()
    word_count = len(words)
    return word_count
if __name__ == "__main__":
    sentence = input("Enter a sentence: ")
    count = countsentence(sentence)
    print(f"The number of words in the sentence is: {count}")  # Example usage, should return the number of words in the input sentence
    
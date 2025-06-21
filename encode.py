def encode(text, shift=3):
    result = ""
    for char in text:
        result += chr((ord(char) + shift) % 256)
    return result

def decode(encoded_text, shift=3):
    result = ""
    for char in encoded_text:
        result += chr((ord(char) - shift) % 256)
    return result

# Example usage
original = input("enter any value :")
encoded = encode(original)
decoded = decode(encoded)

print("Original:", original)
print("Encoded:", encoded)
print("Decoded:", decoded)
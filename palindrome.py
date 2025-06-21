string = str(input("enter your word :"))

def palindrome(word):
    words=word[::-1]
    return words==word
    
print(palindrome(string))
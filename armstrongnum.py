number =int(input("enter your number "))

def armstrongnumber(n):
    sum = 0
    for i in str(n):
        sum = sum+ int(i)**len(str(n))
    return n == sum


print(armstrongnumber(number))

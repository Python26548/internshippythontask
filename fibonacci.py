n = int(input("Enter your number :"))

def fibonacci(na):
	if n <= 0:
		return 0
	elif n == 1:
		return 1
	else:
		return fibonacci(n-1) + fibonacci(n-2)


print(fibonacci(n))
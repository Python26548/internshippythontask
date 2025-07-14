def reverse_list(lst):
    if len(lst) == 0:
        return []
    else:
        return [lst[-1]] + reverse_list(lst[:-1])
    
print(reverse_list([1, 2, 3, 4, 5]))  # Example usage, should return [5, 4, 3, 2, 1]
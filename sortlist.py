def sortList(lst):
    if len(lst) <= 1:
        return lst
    pivot = lst[0]
    less_than_pivot = [x for x in lst[1:] if x <= pivot]
    greater_than_pivot = [x for x in lst[1:] if x > pivot]
    return sortList(less_than_pivot) + [pivot] + sortList(greater_than_pivot)

print(sortList([3, 1, 4, 1, 5, 9, 2, 6, 5]))  # Example usage, should return [1, 1, 2, 3, 4, 5, 5, 6, 9]
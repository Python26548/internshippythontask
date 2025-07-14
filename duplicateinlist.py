def duplicateinlist(lst):
    seen = set()
    duplicates = set()
    for item in lst:
        if item in seen:
            duplicates.add(item)
        else:
            seen.add(item)
    return list(duplicates)
print(duplicateinlist([1, 2, 3, 1, 2, 4, 5]))  # Example usage, should return [1, 2]

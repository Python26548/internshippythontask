import heapq

def find_k_largest_sort(arr, k):
    # Sort the array and return the last k elements
    return sorted(arr)[-k:]

def find_k_largest_heap(arr, k):
    # Use heapq.nlargest to find the k largest elements
    return heapq.nlargest(k, arr)

def main():
    # Get input from the user
    raw_input = input("Enter the list of integers separated by spaces: ")
    arr = list(map(int, raw_input.strip().split()))
    
    k = int(input("Enter the value of k: "))
    
    if k > len(arr) or k <= 0:
        print("Invalid value of k.")
        return

    # Using sorting method
    result_sort = find_k_largest_sort(arr, k)
    print(f"\nTop {k} largest elements using sorting: {result_sort}")

    # Using heap method
    result_heap = find_k_largest_heap(arr, k)
    print(f"Top {k} largest elements using heap: {result_heap}")

if __name__ == "__main__":
    main()

def rotatematrix(matrix):
    if not matrix or not matrix[0]:
        return []

    n = len(matrix)
    m = len(matrix[0])
    rotated_matrix = [[0] * n for _ in range(m)]

    for i in range(n):
        for j in range(m):
            rotated_matrix[j][n - 1 - i] = matrix[i][j]

    return rotated_matrix
if __name__ == "__main__":
    matrix = [
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 9]
    ]
    result = rotatematrix(matrix)
    print("Original Matrix:")
    for row in matrix:
        print(row)
    print("Rotated Matrix:")
    for row in result:
        print(row)  # Example usage, should return the rotated version of the input matrix
        
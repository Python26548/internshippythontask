def sudokuvalidator(board):
    def is_valid_block(block):
        block = [num for num in block if num != 0]
        return len(block) == len(set(block))

    # Check rows
    for row in board:
        if not is_valid_block(row):
            return False

    # Check columns
    for col in range(9):
        if not is_valid_block([board[row][col] for row in range(9)]):
            return False

    # Check 3x3 subgrids
    for row in range(0, 9, 3):
        for col in range(0, 9, 3):
            block = [board[r][c] for r in range(row, row + 3) for c in range(col, col + 3)]
            if not is_valid_block(block):
                return False

    return True
if __name__ == "__main__":
    board = [
        [5, 3, 0, 0, 7, 0, 0, 0, 0],
        [6, 0, 0, 1, 9, 5, 0, 0, 0],
        [0, 9, 8, 0, 0, 0, 0, 6, 0],
        [8, 0, 0, 0, 6, 0, 0, 0, 3],
        [4, 0, 0, 8, 0, 3, 0, 0, 1],
        [7, 0, 0, 0, 2, 0, 0, 0, 6],
        [0, 6, 0, 0, 0, 2, 5, 9],
        [0, 0, 2, 4, 1, 9, 6],
        [3]
    ]
    if sudokuvalidator(board):
        print("The Sudoku board is valid.")
    else:
        print("The Sudoku board is invalid.") # Example usage
        
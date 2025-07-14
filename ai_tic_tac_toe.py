def tic_tac_toe():
    board = [' ' for _ in range(9)]  # Initialize a 3x3 board
    current_player = 'X'

    def print_board():
        print("\n")
        for i in range(3):
            print(f"{board[i*3]} | {board[i*3+1]} | {board[i*3+2]}")
            if i < 2:
                print("---------")
        print("\n")

    def check_winner():
        winning_combinations = [
            (0, 1, 2), (3, 4, 5), (6, 7, 8),  # Rows
            (0, 3, 6), (1, 4, 7), (2, 5, 8),  # Columns
            (0, 4, 8), (2, 4, 6)              # Diagonals
        ]
        for a, b, c in winning_combinations:
            if board[a] == board[b] == board[c] != ' ':
                return board[a]
        return None

    def is_board_full():
        return ' ' not in board

    def get_computer_move():
        # Basic AI: choose first available space
        for i in range(9):
            if board[i] == ' ':
                return i
        return -1  # Should never happen if called correctly

    while True:
        print_board()

        if current_player == 'X':
            move = int(input(f"Player {current_player}, enter your move (1-9): ")) - 1
            if move < 0 or move >= 9 or board[move] != ' ':
                print("Invalid move. Try again.")
                continue
        else:
            print("Computer is thinking...")
            move = get_computer_move()

        board[move] = current_player
        winner = check_winner()

        if winner:
            print_board()
            print(f"Player {winner} wins!")
            break

        if is_board_full():
            print_board()
            print("It's a draw!")
            break

        current_player = 'O' if current_player == 'X' else 'X'

if __name__ == "__main__":
    tic_tac_toe()

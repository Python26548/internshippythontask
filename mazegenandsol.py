def mazegenandsol(maze, start, end):
    rows = len(maze)
    cols = len(maze[0])
    
    def is_valid_move(x, y):
        return 0 <= x < rows and 0 <= y < cols and maze[x][y] == 0
    
    def solve(x, y, path):
        if (x, y) == end:
            return path
        
        maze[x][y] = 2  # Mark as visited
        for dx, dy in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
            nx, ny = x + dx, y + dy
            if is_valid_move(nx, ny):
                result = solve(nx, ny, path + [(nx, ny)])
                if result:
                    return result
        
        maze[x][y] = 0  # Unmark if no solution found
        return None
    
    return solve(start[0], start[1], [start])

# Example usage
maze = [
    [0, 1, 0, 0, 0],
    [0, 1, 0, 1, 0],
    [0, 0, 0, 1, 0],
    [0, 1, 0, 0, 0],
    [0, 0, 0, 1, 0]
]
start = (0, 0)
end = (4, 4)
solution = mazegenandsol(maze, start, end)
if solution:
    print("Path to solution:", solution)
else:
    print("No path found")
# Example usage, should return a path from start to end if one exists   
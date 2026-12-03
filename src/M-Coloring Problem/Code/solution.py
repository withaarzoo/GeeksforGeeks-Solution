class Solution:
    def isSafe(self, node, adj, color, c):
        for neigh in adj[node]:
            if color[neigh] == c:
                return False
        return True

    def solve(self, node, adj, m, color):
        if node == len(adj):
            return True
        for c in range(1, m + 1):
            if self.isSafe(node, adj, color, c):
                color[node] = c
                if self.solve(node + 1, adj, m, color):
                    return True
                color[node] = 0
        return False

    def graphColoring(self, adj, m):
        V = len(adj)
        color = [0] * V
        return self.solve(0, adj, m, color)
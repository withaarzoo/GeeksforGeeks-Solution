class Solution:
    def isBipartite(self, adj: list[list[int]]) -> bool:
        n = len(adj)
        color = [-1] * n
        for i in range(n):
            if color[i] == -1:
                from collections import deque
                q = deque([i])
                color[i] = 0
                while q:
                    u = q.popleft()
                    for v in adj[u]:
                        if color[v] == -1:
                            color[v] = 1 - color[u]
                            q.append(v)
                        elif color[v] == color[u]:
                            return False
        return True
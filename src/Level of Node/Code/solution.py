class Solution:
    def nodeLevel(self, adj: list[list[int]], x: int) -> int:
        n = len(adj)
        if x >= n:
            return -1
        dist = [-1] * n
        from collections import deque
        q = deque()
        dist[0] = 0
        q.append(0)
        while q:
            u = q.popleft()
            if u == x:
                return dist[u]
            for v in adj[u]:
                if dist[v] == -1:
                    dist[v] = dist[u] + 1
                    q.append(v)
        return -1
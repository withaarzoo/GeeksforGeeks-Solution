class Solution:
    def minEdges(self, adj: list[list[int]], u: int, v: int) -> int:
        n = len(adj)
        if u == v:
            return 0
        dist = [-1] * n
        vis = [False] * n
        from collections import deque
        q = deque()
        q.append(u)
        vis[u] = True
        dist[u] = 0
        while q:
            node = q.popleft()
            for nei in adj[node]:
                if not vis[nei]:
                    vis[nei] = True
                    dist[nei] = dist[node] + 1
                    if nei == v:
                        return dist[nei]
                    q.append(nei)
        return -1
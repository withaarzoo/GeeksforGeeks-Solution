class Solution:
    def minHeightRoot(self, adj: list[list[int]]) -> list[int]:
        n = len(adj)
        if n == 1:
            return [0]
        deg = [len(adj[i]) for i in range(n)]
        from collections import deque
        q = deque(i for i in range(n) if deg[i] == 1)
        remaining = n
        while remaining > 2:
            sz = len(q)
            remaining -= sz
            for _ in range(sz):
                u = q.popleft()
                for v in adj[u]:
                    deg[v] -= 1
                    if deg[v] == 1:
                        q.append(v)
        return list(q)
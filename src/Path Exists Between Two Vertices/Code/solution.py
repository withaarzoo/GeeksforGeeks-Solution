class Solution:
    def checkPath(self, adj: list[list[int]], u: int, v: int) -> bool:
        n = len(adj)
        vis = [False] * n
        q = deque()
        q.append(u)
        vis[u] = True
        while q:
            curr = q.popleft()
            if curr == v:
                return True
            for nei in adj[curr]:
                if not vis[nei]:
                    vis[nei] = True
                    q.append(nei)
        return False
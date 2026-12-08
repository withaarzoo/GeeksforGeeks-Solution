class Solution:
    def primMST(self, adj: list[list[list[int]]]) -> int:
        import heapq
        n = len(adj)
        vis = [False] * n
        pq = [(0, 0)]
        ans = 0
        while pq:
            w, u = heapq.heappop(pq)
            if vis[u]:
                continue
            vis[u] = True
            ans += w
            for v, wt in adj[u]:
                if not vis[v]:
                    heapq.heappush(pq, (wt, v))
        return ans
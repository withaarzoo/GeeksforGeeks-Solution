class Solution:
    def findMinCycle(self, adj: list[list[list[int]]]) -> int:
        n = len(adj)
        ans = float('inf')
        edges = []
        for u in range(n):
            for p in adj[u]:
                v, w = p[0], p[1]
                if u < v:
                    edges.append((u, v, w))
        import heapq
        for u, v, w in edges:
            dist = [float('inf')] * n
            dist[u] = 0
            pq = [(0, u)]
            while pq:
                d, curr = heapq.heappop(pq)
                if d > dist[curr]:
                    continue
                for p in adj[curr]:
                    next, wt = p[0], p[1]
                    if (curr == u and next == v) or (curr == v and next == u):
                        continue
                    if dist[next] > dist[curr] + wt:
                        dist[next] = dist[curr] + wt
                        heapq.heappush(pq, (dist[next], next))
            if dist[v] != float('inf'):
                ans = min(ans, dist[v] + w)
        return ans
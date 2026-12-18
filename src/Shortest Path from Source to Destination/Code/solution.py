class Solution:
    def shortestPath(self, adj: list[list[list[int]]], src: int, dest: int) -> list[int]:
        import heapq
        V = len(adj)
        INF = 10**18
        dist = [INF] * (V + 1)
        dist[src] = 0
        pq = [(0, src)]
        while pq:
            d, u = heapq.heappop(pq)
            if d > dist[u]:
                continue
            for e in adj[u - 1]:
                v, w = e[0], e[1]
                if dist[v] > dist[u] + w:
                    dist[v] = dist[u] + w
                    heapq.heappush(pq, (dist[v], v))
        if dist[dest] == INF:
            return [-1]
        rev = [[] for _ in range(V + 1)]
        for u in range(1, V + 1):
            for e in adj[u - 1]:
                v, w = e[0], e[1]
                if dist[u] + w == dist[v]:
                    rev[v].append(u)
        can = [False] * (V + 1)
        from collections import deque
        q = deque([dest])
        can[dest] = True
        while q:
            u = q.popleft()
            for v in rev[u]:
                if not can[v]:
                    can[v] = True
                    q.append(v)
        path = []
        cur = src
        path.append(src)
        while cur != dest:
            nxt = -1
            for e in adj[cur - 1]:
                v, w = e[0], e[1]
                if dist[cur] + w == dist[v] and can[v]:
                    if nxt == -1 or v < nxt:
                        nxt = v
            if nxt == -1:
                return [-1]
            path.append(nxt)
            cur = nxt
        return path
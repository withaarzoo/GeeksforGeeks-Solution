class Solution:
    def diameter(self, adj: list) -> int:
        n = len(adj)
        def bfs(start):
            dist = [-1] * n
            q = [start]
            dist[start] = 0
            far = start
            head = 0
            while head < len(q):
                u = q[head]
                head += 1
                for v in adj[u]:
                    if dist[v] == -1:
                        dist[v] = dist[u] + 1
                        q.append(v)
                        if dist[v] > dist[far]:
                            far = v
            return far, dist[far]
        far1, _ = bfs(0)
        _, diam = bfs(far1)
        return diam
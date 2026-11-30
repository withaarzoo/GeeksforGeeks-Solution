class Solution:
    def countPaths(self, adj: list[list[int]], u: int, v: int) -> int:
        n = len(adj)
        indegree = [0] * n
        for i in range(n):
            for nei in adj[i]:
                indegree[nei] += 1
        from collections import deque
        q = deque()
        for i in range(n):
            if indegree[i] == 0:
                q.append(i)
        topo = []
        while q:
            node = q.popleft()
            topo.append(node)
            for nei in adj[node]:
                indegree[nei] -= 1
                if indegree[nei] == 0:
                    q.append(nei)
        MOD = 10**9 + 7
        dp = [0] * n
        dp[u] = 1
        for node in topo:
            for nei in adj[node]:
                dp[nei] = (dp[nei] + dp[node]) % MOD
        return dp[v]
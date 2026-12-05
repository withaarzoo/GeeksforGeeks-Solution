class Solution:
    def countSCC(self, adj):
        V = len(adj)
        visited = [False] * V
        stack = []
        def dfs1(u):
            visited[u] = True
            for v in adj[u]:
                if not visited[v]:
                    dfs1(v)
            stack.append(u)
        for i in range(V):
            if not visited[i]:
                dfs1(i)
        radj = [[] for _ in range(V)]
        for u in range(V):
            for v in adj[u]:
                radj[v].append(u)
        visited = [False] * V
        count = 0
        def dfs2(u):
            visited[u] = True
            for v in radj[u]:
                if not visited[v]:
                    dfs2(v)
        while stack:
            u = stack.pop()
            if not visited[u]:
                dfs2(u)
                count += 1
        return count
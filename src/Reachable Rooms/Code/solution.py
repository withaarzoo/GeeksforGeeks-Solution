class Solution:
    def reachableRooms(self, n: int, gates: list[list[int]]) -> int:
        adj = [[] for _ in range(n + 1)]
        radj = [[] for _ in range(n + 1)]
        for u, v in gates:
            adj[u].append(v)
            radj[v].append(u)
        vis = [False] * (n + 1)
        order = []
        def dfs1(u):
            vis[u] = True
            for v in adj[u]:
                if not vis[v]:
                    dfs1(v)
            order.append(u)
        for i in range(1, n + 1):
            if not vis[i]:
                dfs1(i)
        comp = [-1] * (n + 1)
        cid = 0
        def dfs2(u, c):
            comp[u] = c
            for v in radj[u]:
                if comp[v] == -1:
                    dfs2(v, c)
        for u in reversed(order):
            if comp[u] == -1:
                dfs2(u, cid)
                cid += 1
        outdeg = [0] * cid
        for u in range(1, n + 1):
            for v in adj[u]:
                if comp[u] != comp[v]:
                    outdeg[comp[u]] += 1
        sinks = 0
        sink_id = -1
        for i in range(cid):
            if outdeg[i] == 0:
                sinks += 1
                sink_id = i
        if sinks != 1:
            return 0
        return sum(1 for i in range(1, n + 1) if comp[i] == sink_id)
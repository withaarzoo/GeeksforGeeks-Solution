class Solution:
    def findAncestors(self, adj: list[list[int]]) -> list[list[int]]:
        V = len(adj)
        rev = [[] for _ in range(V)]
        for u in range(V):
            for v in adj[u]:
                rev[v].append(u)
        ans = [[] for _ in range(V)]
        for i in range(V):
            vis = [False] * V
            temp = []
            def dfs(node):
                vis[node] = True
                for nei in rev[node]:
                    if not vis[nei]:
                        temp.append(nei)
                        dfs(nei)
            dfs(i)
            temp.sort()
            ans[i] = temp
        return ans
class Solution:
    def longestCycle(self, adj: list[list[int]]) -> int:
        n = len(adj)
        ans = -1
        vis = [0] * n
        for i in range(n):
            if vis[i] == 0:
                curr = i
                path = []
                while curr != -1 and vis[curr] == 0:
                    vis[curr] = 1
                    path.append(curr)
                    if not adj[curr]:
                        curr = -1
                    else:
                        curr = adj[curr][0]
                if curr != -1 and vis[curr] == 1:
                    length = 0
                    found = False
                    for node in path:
                        if node == curr:
                            found = True
                        if found:
                            length += 1
                    ans = max(ans, length)
                for node in path:
                    vis[node] = 2
        return ans
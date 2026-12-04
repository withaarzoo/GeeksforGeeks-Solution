class Solution:
    def isCyclic(self, adj: list[list[int]]) -> bool:
        V = len(adj)
        visited = [False] * V
        recStack = [False] * V
        
        for i in range(V):
            if not visited[i]:
                if self.dfs(i, adj, visited, recStack):
                    return True
        return False
    
    def dfs(self, node, adj, visited, recStack):
        visited[node] = True
        recStack[node] = True
        
        for neighbour in adj[node]:
            if not visited[neighbour]:
                if self.dfs(neighbour, adj, visited, recStack):
                    return True
            elif recStack[neighbour]:
                return True
        
        recStack[node] = False
        return False
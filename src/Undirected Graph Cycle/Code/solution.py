class Solution:
	def isCycle(self, adj: list) -> bool:
		V = len(adj)
		vis = [False] * V
		
		def dfs(u, par):
			vis[u] = True
			for v in adj[u]:
				if v == par:
					continue
				if vis[v]:
					return True
				if dfs(v, u):
					return True
			return False
		
		for i in range(V):
			if not vis[i]:
				if dfs(i, -1):
					return True
		return False
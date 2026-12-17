class Solution:
	def isEulerCircuit(self, adj):
		n = len(adj)
		deg = [0] * n
		odd = 0
		start = -1
		for i in range(n):
			deg[i] = len(adj[i])
			if deg[i] & 1:
				odd += 1
			if deg[i] > 0:
				start = i
		if odd > 2:
			return 0
		if start == -1:
			return 2
		vis = [False] * n
		st = [start]
		vis[start] = True
		while st:
			u = st.pop()
			for v in adj[u]:
				if not vis[v]:
					vis[v] = True
					st.append(v)
		for i in range(n):
			if deg[i] > 0 and not vis[i]:
				return 0
		return 2 if odd == 0 else 1
class Solution:
    def isTree(self, V: int, edges: list[list[int]]) -> bool:
        parent = list(range(V))
        rank = [0] * V
        
        def find(x):
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x
        
        for u, v in edges:
            if u == v:
                return False
            pu, pv = find(u), find(v)
            if pu == pv:
                return False
            if rank[pu] < rank[pv]:
                parent[pu] = pv
            elif rank[pu] > rank[pv]:
                parent[pv] = pu
            else:
                parent[pv] = pu
                rank[pu] += 1
        
        root = find(0)
        for i in range(1, V):
            if find(i) != root:
                return False
        return True
class Solution {
    public boolean isTree(int V, int[][] edges) {
        int[] parent = new int[V];
        int[] rank = new int[V];
        for (int i = 0; i < V; i++) parent[i] = i;
        
        for (int[] e : edges) {
            int u = e[0], v = e[1];
            if (u == v) return false;
            int pu = find(parent, u);
            int pv = find(parent, v);
            if (pu == pv) return false;
            if (rank[pu] < rank[pv]) parent[pu] = pv;
            else if (rank[pu] > rank[pv]) parent[pv] = pu;
            else {
                parent[pv] = pu;
                rank[pu]++;
            }
        }
        
        int root = find(parent, 0);
        for (int i = 1; i < V; i++) {
            if (find(parent, i) != root) return false;
        }
        return true;
    }
    
    private int find(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
}
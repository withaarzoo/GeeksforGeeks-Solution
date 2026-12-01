class Solution {
    public boolean isCycle(ArrayList<ArrayList<Integer>> adj) {
        int V = adj.size();
        boolean[] vis = new boolean[V];
        
        for (int i = 0; i < V; i++) {
            if (!vis[i]) {
                if (dfs(i, -1, adj, vis)) return true;
            }
        }
        return false;
    }
    
    private boolean dfs(int u, int par, ArrayList<ArrayList<Integer>> adj, boolean[] vis) {
        vis[u] = true;
        for (int v : adj.get(u)) {
            if (v == par) continue;
            if (vis[v]) return true;
            if (dfs(v, u, adj, vis)) return true;
        }
        return false;
    }
}
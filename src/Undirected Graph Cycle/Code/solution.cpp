class Solution {
  public:
    bool isCycle(vector<vector<int>>& adj) {
        int V = adj.size();
        vector<bool> vis(V, false);
        
        function<bool(int, int)> dfs = [&](int u, int par) {
            vis[u] = true;
            for (int v : adj[u]) {
                if (v == par) continue;
                if (vis[v]) return true;
                if (dfs(v, u)) return true;
            }
            return false;
        };
        
        for (int i = 0; i < V; i++) {
            if (!vis[i]) {
                if (dfs(i, -1)) return true;
            }
        }
        return false;
    }
};
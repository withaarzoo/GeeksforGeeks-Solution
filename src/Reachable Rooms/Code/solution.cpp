class Solution {
  public:
    int reachableRooms(int n, vector<vector<int>>& gates) {
        vector<vector<int>> adj(n + 1), radj(n + 1);
        for (auto &g : gates) {
            int u = g[0], v = g[1];
            adj[u].push_back(v);
            radj[v].push_back(u);
        }
        vector<bool> vis(n + 1, false);
        vector<int> order;
        function<void(int)> dfs1 = [&](int u) {
            vis[u] = true;
            for (int v : adj[u]) if (!vis[v]) dfs1(v);
            order.push_back(u);
        };
        for (int i = 1; i <= n; i++) if (!vis[i]) dfs1(i);
        vector<int> comp(n + 1, -1);
        int cid = 0;
        function<void(int, int)> dfs2 = [&](int u, int c) {
            comp[u] = c;
            for (int v : radj[u]) if (comp[v] == -1) dfs2(v, c);
        };
        for (int i = n - 1; i >= 0; i--) {
            int u = order[i];
            if (comp[u] == -1) dfs2(u, cid++);
        }
        vector<int> outdeg(cid, 0);
        for (int u = 1; u <= n; u++) {
            for (int v : adj[u]) {
                if (comp[u] != comp[v]) outdeg[comp[u]]++;
            }
        }
        int sinks = 0, sinkId = -1;
        for (int i = 0; i < cid; i++) {
            if (outdeg[i] == 0) {
                sinks++;
                sinkId = i;
            }
        }
        if (sinks != 1) return 0;
        int cnt = 0;
        for (int i = 1; i <= n; i++) if (comp[i] == sinkId) cnt++;
        return cnt;
    }
};
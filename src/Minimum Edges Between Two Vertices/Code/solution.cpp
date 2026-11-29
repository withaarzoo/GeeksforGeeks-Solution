class Solution {
  public:
    int minEdges(vector<vector<int>>& adj, int u, int v) {
        int n = adj.size();
        if (u == v) return 0;
        vector<int> dist(n, -1);
        vector<bool> vis(n, false);
        queue<int> q;
        q.push(u);
        vis[u] = true;
        dist[u] = 0;
        while (!q.empty()) {
            int node = q.front();
            q.pop();
            for (int nei : adj[node]) {
                if (!vis[nei]) {
                    vis[nei] = true;
                    dist[nei] = dist[node] + 1;
                    if (nei == v) return dist[nei];
                    q.push(nei);
                }
            }
        }
        return -1;
    }
};
class Solution {
  public:
    int findMinCycle(vector<vector<vector<int>>>& adj) {
        int n = adj.size();
        int ans = INT_MAX;
        vector<tuple<int,int,int>> edges;
        for (int u = 0; u < n; u++) {
            for (auto &p : adj[u]) {
                int v = p[0], w = p[1];
                if (u < v) edges.emplace_back(u, v, w);
            }
        }
        for (auto [u, v, w] : edges) {
            vector<int> dist(n, INT_MAX);
            dist[u] = 0;
            priority_queue<pair<int,int>, vector<pair<int,int>>, greater<pair<int,int>>> pq;
            pq.push({0, u});
            while (!pq.empty()) {
                auto [d, curr] = pq.top(); pq.pop();
                if (d > dist[curr]) continue;
                for (auto &p : adj[curr]) {
                    int next = p[0], wt = p[1];
                    if ((curr == u && next == v) || (curr == v && next == u)) continue;
                    if (dist[next] > dist[curr] + wt) {
                        dist[next] = dist[curr] + wt;
                        pq.push({dist[next], next});
                    }
                }
            }
            if (dist[v] != INT_MAX) ans = min(ans, dist[v] + w);
        }
        return ans;
    }
};
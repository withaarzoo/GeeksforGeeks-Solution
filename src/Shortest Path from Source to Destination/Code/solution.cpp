class Solution {
  public:
    vector<int> shortestPath(vector<vector<vector<int>>> &adj, int src, int dest) {
        int V = adj.size();
        const long long INF = 1e18;
        vector<long long> dist(V + 1, INF);
        priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> pq;
        dist[src] = 0;
        pq.push({0, src});
        while (!pq.empty()) {
            auto [d, u] = pq.top();
            pq.pop();
            if (d > dist[u]) continue;
            for (auto &e : adj[u - 1]) {
                int v = e[0], w = e[1];
                if (dist[v] > dist[u] + w) {
                    dist[v] = dist[u] + w;
                    pq.push({dist[v], v});
                }
            }
        }
        if (dist[dest] == INF) return {-1};
        vector<vector<int>> rev(V + 1);
        for (int u = 1; u <= V; u++) {
            for (auto &e : adj[u - 1]) {
                int v = e[0], w = e[1];
                if (dist[u] + w == dist[v]) rev[v].push_back(u);
            }
        }
        vector<bool> can(V + 1, false);
        queue<int> q;
        can[dest] = true;
        q.push(dest);
        while (!q.empty()) {
            int u = q.front();
            q.pop();
            for (int v : rev[u]) {
                if (!can[v]) {
                    can[v] = true;
                    q.push(v);
                }
            }
        }
        vector<int> path;
        int cur = src;
        path.push_back(src);
        while (cur != dest) {
            int nxt = -1;
            for (auto &e : adj[cur - 1]) {
                int v = e[0], w = e[1];
                if (dist[cur] + w == dist[v] && can[v]) {
                    if (nxt == -1 || v < nxt) nxt = v;
                }
            }
            if (nxt == -1) return {-1};
            path.push_back(nxt);
            cur = nxt;
        }
        return path;
    }
};
class Solution {
  public:
    vector<int> minHeightRoot(vector<vector<int>>& adj) {
        int n = adj.size();
        if (n == 1) return {0};
        vector<int> deg(n);
        for (int i = 0; i < n; i++) deg[i] = adj[i].size();
        queue<int> q;
        for (int i = 0; i < n; i++) if (deg[i] == 1) q.push(i);
        int remaining = n;
        while (remaining > 2) {
            int sz = q.size();
            remaining -= sz;
            for (int i = 0; i < sz; i++) {
                int u = q.front(); q.pop();
                for (int v : adj[u]) {
                    if (--deg[v] == 1) q.push(v);
                }
            }
        }
        vector<int> ans;
        while (!q.empty()) {
            ans.push_back(q.front());
            q.pop();
        }
        return ans;
    }
};